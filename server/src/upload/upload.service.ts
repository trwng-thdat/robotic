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
    return this.uploadFile(file, 'image');
  }

  async uploadPdf(file: Express.Multer.File): Promise<string> {
    return this.uploadFile(file, 'pdf');
  }

  async deleteFileByPublicUrl(publicUrl?: string | null): Promise<void> {
    if (!publicUrl) {
      return;
    }

    const filePath = this.getStoragePathFromPublicUrl(publicUrl);
    if (!filePath) {
      this.logger.warn(`Cannot resolve storage path from URL: ${publicUrl}`);
      return;
    }

    const { error } = await this.supabase.storage
      .from(this.bucketName)
      .remove([filePath]);

    if (error) {
      this.logger.warn(`Supabase delete error: ${error.message}`);
    }
  }

  private async uploadFile(
    file: Express.Multer.File,
    kind: 'image' | 'pdf',
  ): Promise<string> {
    try {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const extension =
        file.originalname.split('.').pop()?.toLowerCase() ||
        (kind === 'pdf' ? 'pdf' : 'jpg');
      const filename = `${kind}s/${uniqueSuffix}.${extension}`;

      const { error } = await this.supabase.storage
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
          `Failed to upload ${kind} to storage`,
        );
      }

      const { data: publicUrlData } = this.supabase.storage
        .from(this.bucketName)
        .getPublicUrl(filename);

      return publicUrlData.publicUrl;
    } catch (error) {
      this.logger.error(
        `Error uploading ${kind}: ${error.message}`,
        error.stack,
      );
      throw new InternalServerErrorException(`Failed to upload ${kind}`);
    }
  }

  private getStoragePathFromPublicUrl(publicUrl: string): string | null {
    try {
      const url = new URL(publicUrl);
      const marker = `/storage/v1/object/public/${this.bucketName}/`;
      const markerIndex = url.pathname.indexOf(marker);

      if (markerIndex === -1) {
        return null;
      }

      return decodeURIComponent(url.pathname.slice(markerIndex + marker.length));
    } catch {
      return null;
    }
  }
}
