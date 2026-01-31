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
import { TeamsService } from './teams.service';
import { Prisma } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/auth.guard';
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}
  @Post()
  @UseGuards(AuthGuard)
  async create(@Body() createTeamDto: Prisma.teamsCreateInput) {
    return this.teamsService.create(createTeamDto);
  }
  @Get()
  async findAll(@Query('eventId') eventId?: string) {
    return this.teamsService.findAll(eventId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.teamsService.findOne(id);
  }
  @Patch(':id')
  @UseGuards(AuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateTeamDto: Prisma.teamsUpdateInput,
  ) {
    return this.teamsService.update(id, updateTeamDto);
  }
  @Delete(':id')
  @UseGuards(AuthGuard)
  async delete(@Param('id') id: string) {
    return this.teamsService.delete(id);
  }
}
