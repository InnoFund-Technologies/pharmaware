import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import { PrismaClient, User } from '@prisma/client';
import { EmailService } from '@server/features/email/service';

export class AuthService {
    private prisma: PrismaClient;
    private emailService: EmailService;
    
    constructor() {
        this.prisma = new PrismaClient();
        this.emailService = new EmailService();
    }

    // User creation and validation methods
    async createUser(userData: {
        email: string;
        roleId: string;
        password: string;
        firstName: string;
        lastName: string;
    }): Promise<User> {
        // Generate a secure salt and hash the password
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(userData.password, salt);

        // Create the user in the database with the hashed password
        const user = await this.prisma.user.create({
            data: {
                email: userData.email.toLowerCase(),
                password: hashedPassword,
                firstName: userData.firstName,
                lastName: userData.lastName,
                salt,
                role: {
                    connect: {
                        id: userData.roleId
                    }
                }
            },
        });

        // Remove sensitive data before returning
        const { password: _, salt: __, ...safeUser } = user;
        return safeUser as User;
    }

    async validateUser(email: string, password: string): Promise<User | null> {
        // Find the user by email
        const user = await this.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            return null;
        }

        // Verify the password using bcrypt
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return null;
        }

        // Remove sensitive data before returning
        const { password: _, salt: __, ...safeUser } = user;
        return safeUser as User;
    }

    // User retrieval methods
    async findUserByEmail(email: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });

        if (!user) {
            return null;
        }

        // Remove sensitive data
        const { password: _, salt: __, ...safeUser } = user;
        return safeUser as User;
    }

    async findUserById(id: string): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            return null;
        }

        // Remove sensitive data
        const { password: _, salt: __, ...safeUser } = user;
        return safeUser as User;
    }

    // Password management methods
    async verifyPassword(userId: string, password: string): Promise<boolean> {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });

        if (!user) {
            return false;
        }

        return bcrypt.compare(password, user.password);
    }

    async updatePassword(userId: string, newPassword: string): Promise<void> {
        // Generate new salt and hash for the new password
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update the user's password in the database
        await this.prisma.user.update({
            where: { id: userId },
            data: {
                password: hashedPassword,
                salt: salt,
            },
        });
    }

    // Password reset flow methods
    async initiatePasswordReset(email: string): Promise<void> {
        const user = await this.findUserByEmail(email);
        if (!user) {
            // Return silently to prevent email enumeration
            return;
        }

        // Generate a secure reset token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

        // Hash the token before storing it
        const hashedToken = crypto
            .createHash('sha256')
            .update(resetToken)
            .digest('hex');

        // Store the hashed token and expiry in the database
        await this.prisma.passwordReset.create({
            data: {
                userId: user.id,
                token: hashedToken,
                expiresAt: resetTokenExpiry,
            },
        });

        // Send the reset email with the unhashed token
        await this.emailService.sendPasswordResetEmail(
            user.email,
            resetToken,
            user.firstName
        );
    }

    async resetPassword(token: string, newPassword: string): Promise<boolean> {
        // Hash the provided token to match against stored hash
        const hashedToken = crypto
            .createHash('sha256')
            .update(token)
            .digest('hex');

        // Find valid reset token
        const resetRecord = await this.prisma.passwordReset.findFirst({
            where: {
                token: hashedToken,
                expiresAt: { gt: new Date() },
                used: false,
            },
            include: { user: true },
        });

        if (!resetRecord) {
            return false;
        }

        // Generate new password hash
        const salt = await bcrypt.genSalt(12);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password and mark token as used in a transaction
        await this.prisma.$transaction([
            this.prisma.user.update({
                where: { id: resetRecord.userId },
                data: {
                    password: hashedPassword,
                    salt: salt,
                },
            }),
            this.prisma.passwordReset.update({
                where: { id: resetRecord.id },
                data: { used: true },
            }),
        ]);

        return true;
    }

    // Token management methods
    async invalidateToken(userId: string): Promise<void> {
        // Add token to blacklist or revoke refresh tokens
        await this.prisma.userSession.updateMany({
            where: { userId },
            data: { isValid: false },
        });
    }

    // Session management methods
    async createSession(userId: string, deviceInfo?: string): Promise<string> {
        const session = await this.prisma.userSession.create({
            data: {
                userId,
                deviceInfo,
                lastActiveAt: new Date(),
                isValid: true,
            },
        });

        return session.id;
    }

    async validateSession(sessionId: string): Promise<boolean> {
        const session = await this.prisma.userSession.findUnique({
            where: { id: sessionId },
        });

        return session?.isValid ?? false;
    }
}