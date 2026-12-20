import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UserRepository } from './repository/users.repository.js';
import { EcryptAdapter } from './adaptares/encrypt.adapter.js';

@Injectable()
export class UsersService {
  constructor(
    private userRespository: UserRepository,
    private readonly encryptAdapter: EcryptAdapter,
  ) {}
  async create(createUserDto: CreateUserDto) {
    try {
      const { password, email, ...userDetails } = createUserDto;
      const hashedPassword = this.encryptAdapter.encryptPassword(password);
      const userResponse = await this.userRespository.createUser({
        ...userDetails,
        email,
        password: hashedPassword,
      });
      return userResponse;
    } catch (error: any) {
      console.log(error);
      if (error.code === '23505') {
        throw new BadRequestException(error.detail);
      }
      throw new InternalServerErrorException();
    }
  }

  async findOne(id: string) {
    try {
      const userFound = await this.userRespository.findUserById(id);
      if (!userFound) {
        throw new BadRequestException(`User with ID: ${id} not found`);
      }
      return userFound;
    } catch (error: any) {
      console.log(error);
      throw new InternalServerErrorException(error.detail);
    }
  }
}
