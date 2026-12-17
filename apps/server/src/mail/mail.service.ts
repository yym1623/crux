import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer'



@Injectable()
export class MailService {
  private readonly transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.getOrThrow<string>('MAIL_HOST'),
      port: Number(this.configService.getOrThrow('MAIL_PORT')),
      secure: false,
      auth: {
        user: this.configService.getOrThrow<string>('MAIL_USER'),
        pass: this.configService.getOrThrow<string>('MAIL_PASSWORD'),
      },
    });
  }


  async sendMail(to: string, subject: string, html: string) {
    return await this.transporter.sendMail({
      from: {
        name: this.configService.getOrThrow<string>('MAIL_FROM_NAME'),
        address: this.configService.getOrThrow<string>('MAIL_USER'),
      },
      to,
      subject,
      html,
    })
  }


}