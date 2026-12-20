import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Notification } from '../entities/notification.entity.js';
import { CreateNotificationDto } from '../dto/create-notification.dto.js';
import { UpdateNotificationDto } from '../dto/update-notification.dto.js';
import { ContextNotificationsStrategy } from '../strategies/context.strategy.js';
import { NotificationStrategyFactory } from '../strategies/notification-strategy.factory.js';

@Injectable()
export class NotificationRespository {
  private readonly logger = new Logger(NotificationRespository.name);

  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
    private readonly strategyFactory: NotificationStrategyFactory,
  ) {}

  async saveNotification(
    createNotification: CreateNotificationDto,
    userId: string,
  ) {
    const notification = {
      ...createNotification,
      user: {
        id: userId,
      },
      status: 'PENDING',
    };

    const sent = await this.sendNotification(notification);
    notification.status = sent ? 'SENT' : 'ERROR';

    const notificationCreated =
      await this.notificationRepository.create(notification);
    const resp = await this.notificationRepository.save(notificationCreated);

    if (!sent) {
      throw new InternalServerErrorException(
        `Error sending notification ${notification.title} via ${notification.chanel}`,
      );
    }
    return resp;
  }

  private async sendNotification(notification: {
    title: string;
    description: string;
    chanel: string;
  }): Promise<boolean> {
    try {
      const strategy = this.strategyFactory.create(notification.chanel);
      const context = new ContextNotificationsStrategy(strategy, {
        title: notification.title,
        description: notification.description,
      });
      const result = await context.executeStrategy();
      return result.ok;
    } catch (error) {
      this.logger.error(
        `Notification failed via ${notification.chanel}`
      );
      console.log(error)
      return false;
    }
  }

  async getAll(id: string) {
    return await this.notificationRepository.find({
      where: {
        user: {
          id,
        },
      },
    });
  }

  async findById(id: string) {
    return await this.notificationRepository.findOneBy({ id });
  }

  async updateById(id: string, update: UpdateNotificationDto) {
    return await this.notificationRepository.update(id, update);
  }

  async delete(id: string) {
    return await this.notificationRepository.delete(id);
  }
}
