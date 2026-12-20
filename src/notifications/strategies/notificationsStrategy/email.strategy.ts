import {
  NotificationPayload,
  NotificationResponse,
  NotificationStrategy,
} from '../interfaces/strategy.interface.js';
import { templateNotificationEmail } from '../../helpers/templateEmail.js'

export class EmailStrategy implements NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse> {
    console.log('Sending email notification....');
    return new Promise<NotificationResponse>((resolve) => {
      setTimeout(() => {
        console.log(templateNotificationEmail(notification))
        resolve({
          ok: true,
        });
        console.log(`email notification sent ${notification.title} yo ${notification.email}`);
      }, 3000);
    });
  }
}
