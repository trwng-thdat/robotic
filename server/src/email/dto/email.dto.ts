import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class sendEmailDto {
  @IsEmail({}, { each: true })
  @IsNotEmpty()
  recipient!: string[];

  @IsString()
  subject!: string;

  @IsString()
  html!: string;

  @IsOptional()
  @IsString()
  text?: string;
}

export class registerEmailDto {
  @IsEmail()
  @IsNotEmpty()
  registeringEmail!: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber!: string;
}
