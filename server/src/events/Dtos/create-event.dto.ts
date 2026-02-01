import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
  IsInt,
  IsEnum,
  IsUUID,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  start_at: string;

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

  @IsUUID()
  @IsOptional()
  created_by?: string;
}
