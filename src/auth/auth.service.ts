import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LoginDto } from './dto/auth-login.dto.js';
import { LoginRepository } from './repository/login.repository.js';
import { EcryptAdapter } from '../users/adaptares/encrypt.adapter.js';
import { User } from '../users/entities/user.entity.js';
import { JwtAdapter } from './adapters/jwt.adapter.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly loginRepository: LoginRepository,
    private readonly encryptAdapter: EcryptAdapter,
    private readonly jwtAdapter: JwtAdapter,
  ) {}

  async create(createAuthDto: LoginDto) {
    try {
      const { email, password } = createAuthDto;
      const userFound = (await this.loginRepository.findUserByEmail(
        email,
      )) as User;

      if (!userFound) {
        throw new NotFoundException('User not found');
      }

      if (this.encryptAdapter.comparePassword(password, userFound.password)) {
        const token = this.jwtAdapter.createToken(userFound.id);

        return {
          userFound,
          token,
        };
      } else {
        throw new BadRequestException('Incorrect credentials');
      }
    } catch (error: any) {
      console.log(error);
      throw new BadRequestException(error.message);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }
}
