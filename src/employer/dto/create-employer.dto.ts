import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateEmployerDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  phone: string;

  @IsNotEmpty()
  companyName: string;

  @IsNotEmpty()
  address: string;

  @MinLength(6)
  password: string;

  @IsOptional()
  profileImage?: string;
}