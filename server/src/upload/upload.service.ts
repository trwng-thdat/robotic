import {
  Injectable,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class UploadService {
  private supabase: SupabaseClient;
  private readonly logger = new Logger(UploadService.name);
  private readonly bucketName: string;

  constructor() {
    const databaseUrl = process.env.DATABASE_URL || '';
    const supabaseKey = process.env.SUPABASE_KEY || '';
    this.bucketName = process.env.SUPABASE_BUCKET || 'images';

    const match = databaseUrl.match(/postgres\.([a-z0-9]+)/);
    const supabaseUrl = match ? `https://${match[1]}.supabase.co` : '';

    if (!supabaseUrl || !supabaseKey) {
      this.logger.warn(
        'Cannot build Supabase URL from DATABASE_URL or SUPABASE_KEY is missing.',
      );
    }

    this.supabase = createClient(supabaseUrl, supabaseKey);
  }

  async uploadImage(file: Express.Multer.File): Promise<string> {
    try {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const extension =
        file.originalname.split('.').pop()?.toLowerCase() || 'jpg';
      const filename = `${uniqueSuffix}.${extension}`;

      const { data, error } = await this.supabase.storage
        .from(this.bucketName)
        .upload(filename, file.buffer, {
          contentType: file.mimetype,
          upsert: false,
        });

      if (error) {
        this.logger.error(
          `Supabase upload error: ${error.message}`,
          error.stack,
        );
        throw new InternalServerErrorException(
          'Failed to upload image to storage',
        );
      }

      const { data: publicUrlData } = this.supabase.storage
        .from(this.bucketName)
        .getPublicUrl(filename);

      return publicUrlData.publicUrl;
    } catch (error) {
      this.logger.error(`Error uploading image: ${error.message}`, error.stack);
      throw new InternalServerErrorException('Failed to upload image');
    }
  }
}
