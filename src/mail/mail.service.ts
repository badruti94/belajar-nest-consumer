/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import * as nodemailer from 'nodemailer';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>(
        'MAIL_HOST',
        'sandbox.smtp.mailtrap.io',
      ),
      port: this.configService.get<number>('MAIL_PORT', 2525),
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASSWORD'),
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string, subject: string) {
    const htmlTemplate = `
    <h1>Halo ${name}</h1>
    <p>Terima kasih telah mendaftar di aplikasi kami. Akun kamu sudah aktif.</p>
    `;

    const info = await this.transporter.sendMail({
      from: '"No Reply" <noreply@myapp.com>',
      to,
      subject,
      html: htmlTemplate,
    });

    this.logger.log(`Email berhasil terkirim ke ${to}`);
    return info;
  }
}
