import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity.js';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto.js';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async createUser(userToSave: CreateUserDto) {
    const userToSaved = await this.userRepository.create(userToSave);
    return await this.userRepository.save(userToSaved);
  }

  async findUserById(id: string) {
    return await this.userRepository.findOneBy({
      id,
    });
  }
}
