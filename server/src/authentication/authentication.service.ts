import {
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { LoginReturnDto, RegisterDto } from './Dtos/auth.dto';
import { JwtService } from '@nestjs/jwt';
import { admin_users } from '@prisma/client';
import { hash, compare } from 'bcrypt';

@Injectable()
export class AuthenticationService {
  private readonly logger = new Logger(AuthenticationService.name);

  constructor(
    private prismaService: PrismaService,
    private jwtService: JwtService,
  ) {}

  register = async (data: RegisterDto): Promise<admin_users> => {
    try {
      this.logger.log(`Registering admin ${data.email}`);

      const admin = await this.prismaService.admin_users.findUnique({
        where: { email: data.email },
      });

      if (admin) {
        throw new HttpException(
          { message: 'Admin with this email already exists' },
          HttpStatus.BAD_REQUEST,
        );
      }

      const hashedPassword = await hash(data.password, 10);

      const res = await this.prismaService.admin_users.create({
        data: {
          email: data.email,
          password_hash: hashedPassword,
        },
      });

      this.logger.log(`Registered admin ${res.id}`);
      return res;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to register admin ${data.email}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Failed to register admin');
    }
  };

  login = async (data: RegisterDto): Promise<LoginReturnDto> => {
    try {
      this.logger.log(`Login attempt for ${data.email}`);

      const admin = await this.prismaService.admin_users.findUnique({
        where: { email: data.email },
      });

      if (!admin) {
        throw new HttpException(
          { message: 'Admin with this email does not exist' },
          HttpStatus.BAD_REQUEST,
        );
      }

      const isPasswordValid = await compare(data.password, admin.password_hash);

      if (!isPasswordValid) {
        throw new HttpException(
          { message: 'Invalid password' },
          HttpStatus.BAD_REQUEST,
        );
      }

      const payload = { sub: admin.id, email: admin.email };
      const accessToken = this.jwtService.sign(payload);

      this.logger.log(`Login successful for ${data.email}`);
      return { accessToken };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Login failed for ${data.email}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException('Login failed');
    }
  };
}
