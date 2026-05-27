import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateRegisterDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  phone: string;
}
