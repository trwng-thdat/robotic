import { IsNotEmpty, IsString, IsIn } from 'class-validator';

export class CreateStageRuleDto {
  @IsNotEmpty()
  @IsString()
  stage: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(['A', 'B', 'C'])
  group: string;

  @IsNotEmpty()
  @IsString()
  html_content: string;
}
