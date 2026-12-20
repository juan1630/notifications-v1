import {
  NotificationPayload,
  NotificationResponse,
  NotificationStrategy,
} from '../interfaces/strategy.interface.js';

export class EmailStrategy implements NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse> {
    console.log('Sending email notification....');
    return new Promise<NotificationResponse>((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
        });
        console.log(`email notification sent ${notification.title} yo ${notification.email}`);
      }, 3000);
    });
  }
}
