import * as bcrypt from 'bcryptjs';
import * as crypto from 'crypto';
import {EmailService} from '@features/email/service';
import prisma from "@server/lib/prisma";
import {ISafeUser} from "@src/types";
import {UserService} from "@features/users/services/userService";

export class AuthService extends UserService {
   private emailService: EmailService;

   constructor() {
      super()
      this.emailService = new EmailService();
   }

   // User creation and validation methods

   async validateUser(identifier: string, password: string): Promise<ISafeUser | null> {
      // Find the user by email, or by username when there is no "@"
      const login = identifier.toLowerCase();
      const user = await prisma.user.findUnique({
         where: login.includes('@') ? {email: login} : {username: login},
         omit: {
            salt: true
         }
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
      const {password: _, ...safeUser} = user;
      return safeUser as ISafeUser;
   }

   // Password management methods
   async verifyPassword(userId: number, password: string): Promise<boolean> {
      const user = await prisma.user.findUnique({
         where: {id: userId},
      });

      if (!user) {
         return false;
      }

      return bcrypt.compare(password, user.password);
   }

   async updatePassword(userId: number, newPassword: string): Promise<void> {
      // Generate new salt and hash for the new password
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // Update the password and end every existing session
      await prisma.$transaction([
         prisma.user.update({
            where: {id: userId},
            data: {
               password: hashedPassword,
               salt: salt,
            },
         }),
         prisma.refreshToken.deleteMany({where: {userId}}),
      ]);
   }

   // Password reset flow methods
   async initiatePasswordReset(email: string): Promise<void> {
      const user = await this.getUserByEmail(email);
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
      await prisma.passwordReset.create({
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
      const resetRecord = await prisma.passwordReset.findFirst({
         where: {
            token: hashedToken,
            expiresAt: {gt: new Date()},
            used: false,
         },
         include: {user: true},
      });

      if (!resetRecord) {
         return false;
      }

      // Generate new password hash
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // Update password and mark token as used in a transaction
      await prisma.$transaction([
         prisma.user.update({
            where: {id: resetRecord.userId},
            data: {
               password: hashedPassword,
               salt: salt,
            },
         }),
         prisma.passwordReset.update({
            where: {id: resetRecord.id},
            data: {used: true},
         }),
         prisma.refreshToken.deleteMany({where: {userId: resetRecord.userId}}),
      ]);

      return true;
   }

   // Token management methods
   async revokeRefreshToken(token: string): Promise<void> {
      await prisma.refreshToken.deleteMany({where: {token}});
   }

   // Session management methods
   async createToken(userId: number, refreshToken: string): Promise<void> {
      await prisma.refreshToken.create({
         data: {
            token: refreshToken,
            userId,
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
         },
      });
   }

   async getRefreshToken(token: string) {
      return prisma.refreshToken.findUnique({
         where: {
            token
         }
      })
   }

   async refreshToken(userId: number, refreshToken: string, newRefreshToken: string) {
      return prisma.$transaction([
         prisma.refreshToken.delete({where: {token: refreshToken}}),
         prisma.refreshToken.create({
            data: {
               token: newRefreshToken,
               userId,
               expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
            },
         }),
      ]);
   }
}