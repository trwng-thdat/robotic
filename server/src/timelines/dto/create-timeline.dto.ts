import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTimelineDto {
  @IsNotEmpty()
  @IsString()
  date: string;

  @IsNotEmpty()
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}
