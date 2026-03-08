import { IsNotEmpty, IsString } from 'class-validator';

export class CreateStageRuleDto {
  @IsNotEmpty()
  @IsString()
  stage: string;

  @IsNotEmpty()
  @IsString()
  html_content: string;
}
