import {
  IsString,
  IsDateString,
  IsOptional,
  IsInt,
  IsEnum,
} from 'class-validator';

export class UpdateEventDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  @IsOptional()
  start_at?: string;

  @IsDateString()
  @IsOptional()
  end_at?: string;

  @IsString()
  @IsOptional()
  location?: string;

  @IsInt()
  @IsOptional()
  capacity?: number;

  @IsString()
  @IsOptional()
  image_url?: string;

  @IsEnum(['DRAFT', 'PUBLISHED', 'CANCELLED'])
  @IsOptional()
  status?: 'DRAFT' | 'PUBLISHED' | 'CANCELLED';
}
