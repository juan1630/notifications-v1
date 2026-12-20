import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';
import { UserRepository } from './repository/users.repository.js';
import { User } from './entities/user.entity.js';
import { EcryptAdapter } from './adaptares/encrypt.adapter.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService, UserRepository, EcryptAdapter],
  exports: [TypeOrmModule, UsersService, EcryptAdapter]
})
export class UsersModule {}
