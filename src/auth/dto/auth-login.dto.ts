import { IsEmail, IsString, MinLength } from 'class-validator';
export class LoginDto {
  @IsString()
  @IsEmail()
  @MinLength(5)
  email: string;
  @IsString()
  @IsEmail()
  @MinLength(7)
  password: string;
}
