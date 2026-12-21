import { IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  @MinLength(5)
  title: string;
  @IsString()
  @MinLength(5)
  description: string;
  @IsString()
  @MinLength(3)
  chanel: string;

  @IsIn(['SMS', 'PUSH', 'EMAIL'])
  @IsString()
  @IsOptional()
  status: string
}
