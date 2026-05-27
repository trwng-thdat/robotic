import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';

@Injectable()
export class RegisterService {
  constructor(private prisma: PrismaService) {}

  create(createRegisterDto: CreateRegisterDto) {
    const email = this.normalizeEmail(createRegisterDto.email);
    const phone = this.normalizePhone(createRegisterDto.phone);

    return this.prisma.register_requests.create({
      data: {
        email,
        phone,
      },
    });
  }

  findAll() {
    return this.prisma.register_requests.findMany({
      orderBy: [{ is_resolve: 'asc' }, { created_at: 'desc' }],
    });
  }

  update(id: string, updateRegisterDto: UpdateRegisterDto) {
    if (typeof updateRegisterDto.is_resolve !== 'boolean') {
      throw new BadRequestException('is_resolve must be boolean');
    }

    return this.prisma.register_requests.update({
      where: { id },
      data: {
        is_resolve: updateRegisterDto.is_resolve,
        updated_at: new Date(),
      },
    });
  }

  private normalizeEmail(email: string) {
    if (typeof email !== 'string') {
      throw new BadRequestException('Email is required');
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      throw new BadRequestException('Email is invalid');
    }

    return normalizedEmail;
  }

  private normalizePhone(phone: string) {
    if (typeof phone !== 'string') {
      throw new BadRequestException('Phone number is required');
    }

    const normalizedPhone = phone.trim();

    if (!normalizedPhone) {
      throw new BadRequestException('Phone number is required');
    }

    return normalizedPhone;
  }
}
