import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { EventsService } from './events.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/auth.guard';
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}
  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() createEventDto: Prisma.eventsCreateInput) {
    return this.eventsService.create(createEventDto);
  }
  @Get()
  async findAll() {
    return this.eventsService.findAll();
  }
}
