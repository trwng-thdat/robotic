import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
import { registerEmailDto, sendEmailDto } from './dto/email.dto';
import { GoogleSheetService } from 'src/google-sheet/google-sheet.service';
@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly googleSheetService: GoogleSheetService,
  ) {}

  emailTransporter() {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false,
      auth: {
        user:
          process.env.EMAIL_USER ||
          this.configService.get<string>('EMAIL_USER'),
        pass:
          process.env.EMAIL_PASSWORD ||
          this.configService.get<string>('EMAIL_PASSWORD'),
      },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 5000,
    });
    return transporter;
  }

  sendCodeTemplate(code: string) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <title>Your Verification Code</title>
      </head>
      <body style="
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background-color: #f4f6f8;
      ">
        <div style="
          max-width: 500px;
          margin: 40px auto;
          background-color: #ffffff;
          border-radius: 12px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        ">
          
          <h2 style="color: #333;">Verification Code</h2>
          
          <p style="color: #666; font-size: 14px;">
            Use the following code to complete your action:
          </p>
          
          <div style="
            margin: 25px 0;
            font-size: 28px;
            letter-spacing: 6px;
            font-weight: bold;
            color: #4a90e2;
            background-color: #eef4ff;
            padding: 15px 20px;
            border-radius: 8px;
            display: inline-block;
          ">
            ${code}
          </div>
          
          <p style="color: #999; font-size: 13px;">
            This code will expire in 5 minutes.
          </p>
          
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />
          
          <p style="color: #bbb; font-size: 12px;">
            If you did not request this code, please ignore this email.
          </p>
        </div>
      </body>
      </html>
    `;
  }

  sendJoinRobocusRequestTemplate(
    registeringEmail: string,
    phoneNumber: string,
  ) {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <title>Xác nhận yêu cầu tham gia Robocus</title>
      </head>
      <body style="
        margin: 0;
        padding: 0;
        font-family: Arial, sans-serif;
        background-color: #f4f6f8;
      ">
        <div style="
          max-width: 500px;
          margin: 40px auto;
          background-color: #ffffff;
          border-radius: 12px;
          padding: 30px;
          text-align: left;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        ">
          <h2 style="color: #333; margin-top: 0; text-align: center;">
            Xác nhận đã gửi yêu cầu tham gia Robocus
          </h2>

          <p style="color: #666; font-size: 14px; line-height: 1.6;">
            Chúng tôi đã nhận được yêu cầu tham gia Robocus của bạn.
          </p>

          <p style="color: #666; font-size: 14px; margin-bottom: 8px;">
            Thông tin bạn đã đăng ký:
          </p>

          <div style="
            background-color: #eef4ff;
            border-radius: 8px;
            padding: 14px 16px;
            color: #2f3a4a;
            font-size: 14px;
            line-height: 1.8;
          ">
            <div><strong>Email đăng ký:</strong> ${registeringEmail}</div>
            <div><strong>Số điện thoại:</strong> ${phoneNumber}</div>
          </div>

          <p style="color: #666; font-size: 14px; line-height: 1.6; margin-top: 18px;">
            Đội ngũ Robocus sẽ xem xét yêu cầu và liên hệ với bạn trong thời gian sớm nhất.
          </p>

          <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;" />

          <p style="color: #999; font-size: 12px; line-height: 1.6; margin: 0;">
            Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email.
          </p>
        </div>
      </body>
      </html>
    `;
  }

  timeout(ms: number) {
    return new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error('Send mail timeout'));
      }, ms);
    });
  }

  async sendEmail(dto: sendEmailDto, form: registerEmailDto) {
    const transporter = this.emailTransporter();

    const options: nodemailer.SendMailOptions = {
      from: this.configService.get<string>('EMAIL_USER'),
      to: dto.recipient,
      subject: dto.subject,
      html: dto.html,
    };

    try {
      this.logger.log(`Sending request for ${form.registeringEmail}`);
      // await Promise.race([transporter.sendMail(options), this.timeout(5000)]);

      await Promise.race([
        this.googleSheetService.appendData(
          form.registeringEmail,
          form.phoneNumber,
        ),
        this.timeout(5000),
      ]);

      this.logger.log(`Request sent successfully for ${form.registeringEmail}`);
      return { message: 'Request sent successfully' };
    } catch (error) {
      this.logger.error(`Error sending email: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to send email');
    }
  }
}
