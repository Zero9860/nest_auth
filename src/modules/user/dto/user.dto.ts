import {
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    MinLength,
  } from 'class-validator';
import { Role } from '../role.enum';

  
  export class RegisterUserDto {
    @IsNotEmpty({ message: 'Name is required' })
    name!: string;
  
    @IsEmail({}, { message: 'Invalid email format' })
    email!: string;
  
    @MinLength(6, { message: 'Password must be at least 6 characters' })
    password!: string;
  
    @IsOptional()
    @IsEnum(Role, { message: 'Invalid role value' })
    role?: Role;
  }
  