import { IsIn, IsString, MinLength } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  @MinLength(5)
  title: string;
  @IsString()
  @MinLength(5)
  description: string;
  @IsString()
  @MinLength(5)
  chanel: string;

  @IsIn(['SMS', 'PUSH', 'EMAIL'])
  staus: string;
  @IsString()
  status: string
}
