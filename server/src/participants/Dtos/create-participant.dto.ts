import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsUUID,
  IsEnum,
} from 'class-validator';

export class CreateParticipantDto {
  @IsString()
  @IsNotEmpty()
  first_name: string;

  @IsString()
  @IsNotEmpty()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsUUID()
  event_id: string;

  @IsUUID()
  @IsOptional()
  team_id?: string;

  @IsEnum(['REGISTERED', 'CANCELLED', 'ATTENDED'])
  @IsOptional()
  status?: 'REGISTERED' | 'CANCELLED' | 'ATTENDED';
}
