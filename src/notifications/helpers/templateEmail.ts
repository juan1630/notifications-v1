import { NotificationPayload } from '../strategies/interfaces/strategy.interface.js';

export function templateNotificationEmail(notification: NotificationPayload) {
  return `Title: ${notification.title.toUpperCase()}
        description: ${notification.description}
        sent to: ${notification.email}
    `;
}
