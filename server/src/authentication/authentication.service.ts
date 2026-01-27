import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { LoginReturnDto, RegisterDto } from './Dtos/auth.dto';
import { JwtService } from '@nestjs/jwt';
import { Admin } from '@prisma/client';
import { hash, compare } from 'bcrypt';

@Injectable()
export class AuthenticationService {
  constructor(
    private prismaService: PrismaService,
    private jwtService: JwtService,
  ) {}

  register = async (data: RegisterDto): Promise<Admin> => {
    const admin = await this.prismaService.admin.findUnique({
      where: { email: data.email },
    });

    if (admin) {
      throw new HttpException(
        { message: 'Admin with this email already exists' },
        HttpStatus.BAD_REQUEST,
      );
    }

    const hashedPassword = await hash(data.password, 10);

    const res = await this.prismaService.admin.create({
      data: {
        email: data.email,
        password: hashedPassword,
      },
    });

    return res;
  };

  login = async (data: RegisterDto): Promise<LoginReturnDto> => {
    const admin = await this.prismaService.admin.findUnique({
      where: { email: data.email },
    });

    if (!admin) {
      throw new HttpException(
        { message: 'Admin with this email does not exist' },
        HttpStatus.BAD_REQUEST,
      );
    }

    const isPasswordValid = await compare(data.password, admin.password);

    if (!isPasswordValid) {
      throw new HttpException(
        { message: 'Invalid password' },
        HttpStatus.BAD_REQUEST,
      );
    }

    const payload = { sub: admin.id, email: admin.email };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken };
  };
}
