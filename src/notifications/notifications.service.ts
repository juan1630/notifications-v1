import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { CreateNotificationDto } from './dto/create-notification.dto.js';
import { UpdateNotificationDto } from './dto/update-notification.dto.js';
import { NotificationRespository } from './repository/notifications.repository.js';
import { NotificationsEnum } from './enums/notifications.enum.js';
@Injectable()
export class NotificationsService {
  constructor(
    private readonly notificationRepository: NotificationRespository,
  ) {}

  async create(createNotificationDto: CreateNotificationDto, userId: string) {
    if (
      createNotificationDto.chanel.trim().toUpperCase() ===
      NotificationsEnum.Sms
    ) {
      if (createNotificationDto.description.length > 160) {
        throw new BadRequestException(
          `Description for SMS only can contains 160 characters`,
        );
      }
    }
    try {
      return await this.notificationRepository.saveNotification(
        createNotificationDto,
        userId,
      );
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException();
    }
  }

  findAll(id: string) {
    try {
      return this.notificationRepository.getAll(id);
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException();
    }
  }

  async findOne(id: string) {
    try {
      const notification = await this.notificationRepository.findById(id);
      if (!notification) {
        throw new NotFoundException('notification not found');
      }

      return notification;
    } catch (error: any) {
      console.log(error);
      if (error.status === 404) {
        throw new NotFoundException();
      }
      throw new InternalServerErrorException();
    }
  }

  async update(id: string, updateNotificationDto: UpdateNotificationDto) {
    const notification = await this.findOne(id);
    if (!notification) {
      throw new NotFoundException(`Notication with ID: ${id} not found`);
    }

    const updatedResponse = await this.notificationRepository.updateById(
      id,
      updateNotificationDto,
    );
    if (updatedResponse) {
      return true;
    }

    throw new BadRequestException();
  }

  async remove(id: string) {
    const notificationFound = await this.findOne(id);
    if (notificationFound) {
      const resp = await this.notificationRepository.delete(id);
      if (resp) {
        return true;
      }
    }
  }
}
