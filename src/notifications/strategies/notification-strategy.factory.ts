import { BadRequestException, Injectable } from '@nestjs/common';
import { NotificationsEnum } from '../enums/notifications.enum.js';
import { NotificationStrategy } from './interfaces/strategy.interface.js';
import { EmailStrategy } from './notificationsStrategy/email.strategy.js';
import { PushStrategy } from './notificationsStrategy/push.strategy.js';
import { SmsStrategy } from './notificationsStrategy/sms.strategy.js';

@Injectable()
export class NotificationStrategyFactory {
  private readonly strategies = new Map<
    NotificationsEnum,
    NotificationStrategy
  >([
    [NotificationsEnum.Sms, new SmsStrategy()],
    [NotificationsEnum.Push, new PushStrategy()],
    [NotificationsEnum.Email, new EmailStrategy()],
  ]);

  create(channel: string): NotificationStrategy {
    const normalizedChannel = channel.trim().toUpperCase() as NotificationsEnum;
    const strategy = this.strategies.get(normalizedChannel);

    if (!strategy) {
      throw new BadRequestException(
        `Unsupported notification channel: ${channel}`
      );
    }

    return strategy;
  }
}
