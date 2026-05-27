import { IsNotEmpty, IsOptional, IsString, Length, Matches } from 'class-validator';

export class CreateTableDto {
  @IsNotEmpty()
  @IsString()
  @Length(1, 1)
  @Matches(/^[a-z]$/i, { message: 'name must be one letter' })
  name: string;

  @IsOptional()
  @IsString()
  html?: string;
}
