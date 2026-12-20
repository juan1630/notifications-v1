import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from '../../users/entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class LoginRepository {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

   async findUserByEmail(email: string) {
    try {
      const user = await this.userRepository.findOneBy({ email });
      return user;
    } catch (error) {
      console.log(error);
      throw new BadRequestException(`user with email: ${email}`);
    }
  }
}
