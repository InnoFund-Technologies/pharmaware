import { createTransport, Transporter } from "nodemailer";
import * as handlebars from "handlebars";
import * as fs from "fs/promises";
import * as path from "path";

export class EmailService {
  private transporter: Transporter;
  private templates: Map<string, handlebars.TemplateDelegate>;

  constructor() {
    // Initialize the email transporter with your SMTP configuration
    this.transporter = createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Initialize template cache
    this.templates = new Map();

    // Load email templates when service starts
    this.loadTemplates().catch((error) => {
      console.error("Failed to load email templates:", error);
    });
  }

  // Load and compile all email templates on startup
  private async loadTemplates(): Promise<void> {
    const templateDir = path.join(__dirname, "templates");

    try {
      // Get list of template files
      const files = await fs.readdir(templateDir);

      // Load and compile each template
      for (const file of files) {
        if (file.endsWith(".hbs")) {
          const templatePath = path.join(templateDir, file);
          const templateContent = await fs.readFile(templatePath, "utf-8");
          const templateName = path.basename(file, ".hbs");

          // Compile the template and store it in the cache
          this.templates.set(templateName, handlebars.compile(templateContent));
        }
      }
    } catch (error) {
      console.error("Error loading email templates:", error);
      throw error;
    }
  }

  // Helper method to get compiled template
  private getTemplate(templateName: string): handlebars.TemplateDelegate {
    const template = this.templates.get(templateName);
    if (!template) {
      throw new Error(`Email template '${templateName}' not found`);
    }
    return template;
  }

  // Generic method to send emails
  private async sendEmail(options: {
    to: string;
    subject: string;
    html: string;
    from?: string;
  }): Promise<void> {
    try {
      const mailOptions = {
        from: options.from || process.env.EMAIL_FROM,
        to: options.to,
        subject: options.subject,
        html: options.html,
      };

      await this.transporter.sendMail(mailOptions);
    } catch (error) {
      console.error("Failed to send email:", error);
      throw new Error("Failed to send email");
    }
  }

  // Send password reset email
  async sendPasswordResetEmail(
    email: string,
    resetToken: string,
    firstName: string
  ): Promise<void> {
    const template = this.getTemplate("password-reset");
    const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;

    const html = template({
      firstName,
      resetUrl,
      expiryTime: "1 hour",
      appName: process.env.APP_NAME,
    });

    await this.sendEmail({
      to: email,
      subject: "Reset Your Password",
      html,
    });
  }

  // Send welcome email after registration
  async sendWelcomeEmail(email: string, firstName: string): Promise<void> {
    const template = this.getTemplate("welcome");

    const html = template({
      firstName,
      loginUrl: `${process.env.APP_URL}/login`,
      appName: process.env.APP_NAME,
    });

    await this.sendEmail({
      to: email,
      subject: `Welcome to ${process.env.APP_NAME}!`,
      html,
    });
  }

  // Send password changed confirmation
  async sendPasswordChangedEmail(
    email: string,
    firstName: string
  ): Promise<void> {
    const template = this.getTemplate("password-changed");

    const html = template({
      firstName,
      supportEmail: process.env.SUPPORT_EMAIL,
      appName: process.env.APP_NAME,
    });

    await this.sendEmail({
      to: email,
      subject: "Your Password Has Been Changed",
      html,
    });
  }

  // Send security alert for suspicious activity
  async sendSecurityAlertEmail(
    email: string,
    firstName: string,
    details: {
      activity: string;
      location: string;
      deviceInfo: string;
      timestamp: Date;
    }
  ): Promise<void> {
    const template = this.getTemplate("security-alert");

    const html = template({
      firstName,
      activity: details.activity,
      location: details.location,
      deviceInfo: details.deviceInfo,
      timestamp: details.timestamp.toLocaleString(),
      supportEmail: process.env.SUPPORT_EMAIL,
      appName: process.env.APP_NAME,
    });

    await this.sendEmail({
      to: email,
      subject: "Security Alert: Unusual Account Activity",
      html,
    });
  }
}
