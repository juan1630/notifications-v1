import { IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(1)
  fullName: string;
  @IsEmail()
  @IsString()
  @MinLength(5)
  email: string;
  @IsString()
  @MinLength(7)
  password: string;
  @IsString()
  phoneNumber: string;
}
