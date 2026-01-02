import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegisterUserDto } from './dto/user.dto';
import { LoginUserDto } from './dto/login.dto';
import { User } from './entity/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // Corrected method to actually find user by email
  async findUserByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  // Register user without validation
  async register(dto: RegisterUserDto) {
    const user = this.userRepo.create(dto);
    return this.userRepo.save(user);
  }

  // Login without validating credentials
  async login(dto: LoginUserDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
  }
}
