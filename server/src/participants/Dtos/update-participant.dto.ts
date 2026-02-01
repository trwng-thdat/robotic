import { IsString, IsEmail, IsOptional, IsUUID, IsEnum } from 'class-validator';

export class UpdateParticipantDto {
  @IsString()
  @IsOptional()
  first_name?: string;

  @IsString()
  @IsOptional()
  last_name?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsUUID()
  @IsOptional()
  team_id?: string;

  @IsEnum(['REGISTERED', 'CANCELLED', 'ATTENDED'])
  @IsOptional()
  status?: 'REGISTERED' | 'CANCELLED' | 'ATTENDED';
}
