import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsService } from './notifications.service.js';
import { NotificationsController } from './notifications.controller.js';
import { NotificationRespository } from './repository/notifications.repository.js';
import { Notification } from './entities/notification.entity.js';
import { JwtAdapter } from '../auth/adapters/jwt.adapter.js';
import { NotificationStrategyFactory } from './strategies/notification-strategy.factory.js';
import { ValidateStrategyFactory } from './validateSenderstrategy/validateStrategy.factory.js'
import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Notification]), UsersModule],
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    NotificationRespository,
    NotificationStrategyFactory,
    JwtAdapter,
    ValidateStrategyFactory
  ],
  exports: [TypeOrmModule]
})
export class NotificationsModule {}
