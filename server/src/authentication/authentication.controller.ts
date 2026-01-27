import { Controller, Post, Body, Get } from '@nestjs/common';
import { LoginReturnDto, RegisterDto } from './Dtos/auth.dto';
import { Admin } from '@prisma/client';
import { AuthenticationService } from './authentication.service';

@Controller('authentication')
export class AuthenticationController {
  constructor(private authService: AuthenticationService) {}

  @Post('register')
  register(@Body() body: RegisterDto): Promise<Admin> {
    return this.authService.register(body);
  }

  @Post('login')
  login(@Body() body: RegisterDto): Promise<LoginReturnDto> {
    return this.authService.login(body);
  }
}
