// mail/mail.service.ts
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend: Resend;
  constructor(private configService: ConfigService) {
    this.resend = new Resend(configService.get<string>('email.resendApiKey'));
  }

  async sendPasswordResetEmail(email: string, token: string, name: string) {

   const resetLink = `http://localhost:3001/reset_password?token=${token}`;

    this.resend.emails.send({
      from: 'onboarding@resend.dev',
      to: email,
      subject: 'Сброс пароля на TeamUp Dev',
       html: `
        <div style="max-width: 600px; margin: 0 auto; padding: 40px; font-family: Arial, sans-serif; background: #1a1a2e; color: #e0e0e0; border-radius: 12px;">
          <h1 style="color: #6366f1; text-align: center;">Сброс пароля</h1>
          <p>Здравствуйте, ${name}!</p>
          <p>Вы запросили сброс пароля на платформе <strong>TeamUp Dev</strong>.</p>
          <p>Для установки нового пароля нажмите на кнопку ниже:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}" style="display: inline-block; padding: 12px 32px; background: #6366f1; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold;">
              Сбросить пароль
            </a>
          </div>
          <p>Ссылка действительна в течение <strong>1 часа</strong>.</p>
          <p>Если вы не запрашивали сброс пароля, просто проигнорируйте это письмо.</p>
          <hr style="border-color: #333; margin: 20px 0;" />
          <p style="font-size: 12px; color: #666; text-align: center;">
            © 2025 TeamUp Dev. Все права защищены.
          </p>
        </div>
      `,
    });
  }
}
