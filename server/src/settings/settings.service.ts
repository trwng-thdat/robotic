import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import {
  isValidSettingKey,
  getAllowedKeys,
} from '../constants/settings.constants';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getAllSettings() {
    const settings = await this.prisma.settings.findMany({
      orderBy: { key: 'asc' },
    });

    const grouped = {
      contest: {},
      notification: {},
      admin: {},
    };

    settings.forEach((setting) => {
      if (setting.key.startsWith('contest.')) {
        const key = setting.key.replace('contest.', '');
        grouped.contest[key] = setting.value;
      } else if (setting.key.startsWith('notification.')) {
        const key = setting.key.replace('notification.', '');
        grouped.notification[key] = setting.value;
      } else if (setting.key.startsWith('admin.')) {
        const key = setting.key.replace('admin.', '');
        grouped.admin[key] = setting.value;
      }
    });

    return {
      success: true,
      data: grouped,
    };
  }

  async getSettingByKey(key: string) {
    if (!isValidSettingKey(key)) {
      throw new BadRequestException(
        `Invalid setting key: ${key}. Allowed keys: ${getAllowedKeys().join(', ')}`,
      );
    }

    const setting = await this.prisma.settings.findUnique({
      where: { key },
    });

    if (!setting) {
      throw new NotFoundException(`Setting with key "${key}" not found`);
    }

    return {
      success: true,
      data: setting,
    };
  }

  async updateSetting(key: string, value: any) {
    if (!isValidSettingKey(key)) {
      throw new BadRequestException(
        `Invalid setting key: ${key}. Allowed keys: ${getAllowedKeys().join(', ')}`,
      );
    }

    const existingSetting = await this.prisma.settings.findUnique({
      where: { key },
    });

    if (!existingSetting) {
      throw new NotFoundException(`Setting with key "${key}" not found`);
    }

    const updated = await this.prisma.settings.update({
      where: { key },
      data: {
        value,
        updated_at: new Date(),
      },
    });

    return {
      success: true,
      message: `Setting "${key}" updated successfully`,
      data: updated,
    };
  }

  async batchUpdateSettings(settings: Record<string, any>) {
    const keys = Object.keys(settings);
    const updated: string[] = [];
    const errors: string[] = [];

    for (const key of keys) {
      if (!isValidSettingKey(key)) {
        errors.push(`Invalid key: ${key}`);
      }
    }

    if (errors.length > 0) {
      throw new BadRequestException({
        message: 'Invalid setting keys provided',
        errors,
        allowedKeys: getAllowedKeys(),
      });
    }

    for (const [key, value] of Object.entries(settings)) {
      try {
        await this.prisma.settings.update({
          where: { key },
          data: {
            value,
            updated_at: new Date(),
          },
        });
        updated.push(key);
      } catch (error) {
        errors.push(`Failed to update ${key}: ${error.message}`);
      }
    }

    return {
      success: errors.length === 0,
      message: `Updated ${updated.length} settings successfully`,
      updated,
      errors: errors.length > 0 ? errors : undefined,
    };
  }

  async getSettingsByCategory(category: 'contest' | 'notification' | 'admin') {
    const settings = await this.prisma.settings.findMany({
      where: {
        key: {
          startsWith: `${category}.`,
        },
      },
      orderBy: { key: 'asc' },
    });

    const result = {};
    settings.forEach((setting) => {
      const key = setting.key.replace(`${category}.`, '');
      result[key] = setting.value;
    });

    return {
      success: true,
      category,
      data: result,
    };
  }
}
