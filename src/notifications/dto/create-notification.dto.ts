import { IsIn, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  @MinLength(5)
  title: string;

  @IsString()
  @MinLength(5)
  @MaxLength(160)
  description: string;

  @IsString()
  @MinLength(3)
  chanel: string;

  @IsString()
  @MinLength(5)
  sendTo: string;

  @IsIn(['SMS', 'PUSH', 'EMAIL'])
  @IsString()
  @IsOptional()
  status: string;
}
