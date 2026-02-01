import { IsNotEmpty } from 'class-validator';

export class UpdateSettingDto {
  @IsNotEmpty({ message: 'Value is required' })
  value: any;
}
