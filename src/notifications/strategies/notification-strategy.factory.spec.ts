import { NotificationsEnum } from '../enums/notifications.enum.js';
import { NotificationStrategyFactory } from './notification-strategy.factory.js';
import { EmailStrategy } from './notificationsStrategy/email.strategy.js';
import { PushStrategy } from './notificationsStrategy/push.strategy.js';
import { SmsStrategy } from './notificationsStrategy/sms.strategy.js';

describe('NotificationStrategyFactory', () => {
  const factory = new NotificationStrategyFactory();

  it.each([
    [NotificationsEnum.Sms, SmsStrategy],
    [NotificationsEnum.Push, PushStrategy],
    [NotificationsEnum.Email, EmailStrategy],
  ])('creates the strategy for %s', (channel, Strategy) => {
    expect(factory.create(channel)).toBeInstanceOf(Strategy);
  });

  it('rejects unsupported channels', () => {
    expect(() => factory.create('UNKNOWN')).toThrow(
      'Unsupported notification channel: UNKNOWN',
    );
  });
});
