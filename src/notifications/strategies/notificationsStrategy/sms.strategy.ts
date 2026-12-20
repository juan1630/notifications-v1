import {
  NotificationPayload,
  NotificationResponse,
  NotificationStrategy,
} from '../interfaces/strategy.interface.js';

export class SmsStrategy implements NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse> {
    console.log('Sending sms notification....');
    return new Promise<NotificationResponse>((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
        });
        console.log(`sms notifications sent ${notification.title} to ${notification.phone}`);
      }, 3000);
    });
  }
}
