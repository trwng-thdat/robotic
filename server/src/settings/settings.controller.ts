import {
  Controller,
  Get,
  Put,
  Patch,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SettingsService } from './settings.service';
import { UpdateSettingDto } from './Dtos/update-setting.dto';
import { BatchUpdateSettingsDto } from './Dtos/batch-update-settings.dto';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get()
  async getAllSettings() {
    return this.settingsService.getAllSettings();
  }

  @Get(':key')
  async getSettingByKey(@Param('key') key: string) {
    return this.settingsService.getSettingByKey(key);
  }

  @Get('category/:category')
  async getSettingsByCategory(
    @Param('category') category: 'contest' | 'notification' | 'admin',
  ) {
    return this.settingsService.getSettingsByCategory(category);
  }

  @Put(':key')
  @HttpCode(HttpStatus.OK)
  async updateSetting(
    @Param('key') key: string,
    @Body() updateSettingDto: UpdateSettingDto,
  ) {
    return this.settingsService.updateSetting(key, updateSettingDto.value);
  }

  @Patch('batch')
  @HttpCode(HttpStatus.OK)
  async batchUpdateSettings(@Body() batchUpdateDto: BatchUpdateSettingsDto) {
    return this.settingsService.batchUpdateSettings(batchUpdateDto.settings);
  }
}
