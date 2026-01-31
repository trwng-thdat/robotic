import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ParticipantsService } from './participants.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('participants')
export class ParticipantsController {
  constructor(private readonly participantsService: ParticipantsService) {}

  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() createParticipantDto: Prisma.participantsCreateInput) {
    return this.participantsService.create(createParticipantDto);
  }

  @Get()
  async findAll(@Query('eventId') eventId?: string) {
    return this.participantsService.findAll(eventId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.participantsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateParticipantDto: Prisma.participantsUpdateInput,
  ) {
    return this.participantsService.update(id, updateParticipantDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  async delete(@Param('id') id: string) {
    return this.participantsService.delete(id);
  }
}
