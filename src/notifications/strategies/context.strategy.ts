import {
  NotificationPayload,
  NotificationStrategy,
} from './interfaces/strategy.interface.js';

export class ContextNotificationsStrategy {
  constructor(
    private readonly strategy: NotificationStrategy,
    private readonly notification: NotificationPayload,
  ) {}

  async executeStrategy() {
    return this.strategy.sendNotifications(this.notification);
  }
}