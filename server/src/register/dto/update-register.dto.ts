import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateRegisterDto {
  @IsNotEmpty()
  @IsBoolean()
  is_resolve: boolean;
}
