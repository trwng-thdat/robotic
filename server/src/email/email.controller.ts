import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import { registerEmailDto, sendEmailDto } from './dto/email.dto';

@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('contact')
  async sendContactEmail(@Body() body: registerEmailDto) {
    const recipient = [body.registeringEmail];
    const html = this.emailService.sendJoinRobocusRequestTemplate(
      body.registeringEmail,
      body.phoneNumber,
    );

    const registerForm = {
      recipient,
      html,
      subject: 'Đăng ký tham gia Robocus',
    };
    return this.emailService.sendEmail(registerForm, body);
  }
}
