import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateRegisterDto } from './dto/create-register.dto';
import { UpdateRegisterDto } from './dto/update-register.dto';

@Injectable()
export class RegisterService {
  private readonly logger = new Logger(RegisterService.name);

  constructor(private prisma: PrismaService) {}

  async create(createRegisterDto: CreateRegisterDto) {
    try {
      const email = this.normalizeEmail(createRegisterDto.email);
      const phone = this.normalizePhone(createRegisterDto.phone);

      this.logger.log(`Creating register request for ${email}`);

      const request = await this.prisma.register_requests.create({
        data: {
          email,
          phone,
        },
      });

      this.logger.log(`Created register request ${request.id}`);
      return request;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to create register request: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException(
        'Failed to create register request',
      );
    }
  }

  async findAll() {
    try {
      this.logger.log('Fetching all register requests');
      return await this.prisma.register_requests.findMany({
        orderBy: [{ is_resolve: 'asc' }, { created_at: 'desc' }],
      });
    } catch (error) {
      this.logger.error(
        `Failed to fetch register requests: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException(
        'Failed to fetch register requests',
      );
    }
  }

  async update(id: string, updateRegisterDto: UpdateRegisterDto) {
    try {
      if (typeof updateRegisterDto.is_resolve !== 'boolean') {
        throw new BadRequestException('is_resolve must be boolean');
      }

      this.logger.log(`Updating register request ${id}`);

      const request = await this.prisma.register_requests.update({
        where: { id },
        data: {
          is_resolve: updateRegisterDto.is_resolve,
          updated_at: new Date(),
        },
      });

      this.logger.log(`Updated register request ${id}`);
      return request;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(
        `Failed to update register request ${id}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException(
        'Failed to update register request',
      );
    }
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
