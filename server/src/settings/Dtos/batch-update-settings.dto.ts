import { IsObject, IsNotEmpty } from 'class-validator';

export class BatchUpdateSettingsDto {
  @IsNotEmpty({ message: 'Settings object is required' })
  @IsObject({ message: 'Settings must be an object' })
  settings: Record<string, any>;
}
