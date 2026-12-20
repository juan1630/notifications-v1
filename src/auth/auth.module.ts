import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { UsersModule } from '../users/users.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity.js';
import { LoginRepository } from './repository/login.repository.js';
import { JwtAdapter } from './adapters/jwt.adapter.js'
@Module({
  controllers: [AuthController],
  providers: [AuthService, LoginRepository, JwtAdapter],
  imports: [UsersModule, TypeOrmModule.forFeature([User])],
})
export class AuthModule {}
