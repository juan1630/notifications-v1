import {
  NotificationPayload,
  NotificationResponse,
  NotificationStrategy,
} from '../interfaces/strategy.interface.js';

export class PushStrategy implements NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse> {
    console.log('Sending push notification....');
    return new Promise<NotificationResponse>((resolve, reject) => {
      setTimeout(() => {
        resolve({
          ok: true,
        });
        console.log(`Push notification sent ${notification.title}`);
      }, 3000);
    });
  }
}
