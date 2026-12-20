import { InternalServerErrorException, Logger } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Notification } from '../entities/notification.entity.js';
import { NotificationStrategyFactory } from '../strategies/notification-strategy.factory.js';
import { UserRepository } from '../../users/repository/users.repository.js';
import { NotificationRespository } from './notifications.repository.js';

describe('NotificationRespository', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('saves rejected notifications with ERROR status', async () => {
    const typeOrmRepository = {
      create: vi.fn((notification: Notification) => notification),
      save: vi.fn(async (notification: Notification) => notification),
    } as unknown as Repository<Notification>;
    const strategyFactory = {
      create: vi.fn(() => ({
        sendNotifications: vi.fn().mockRejectedValue(new Error('Send failed')),
      })),
    } as unknown as NotificationStrategyFactory;
    const userRepository = {
      findUserById: vi.fn().mockResolvedValue({ id: 'user-id' }),
    } as unknown as UserRepository;
    const repository = new NotificationRespository(
      typeOrmRepository,
      strategyFactory,
      userRepository,
    );
    const loggerError = vi
      .spyOn(Logger.prototype, 'error')
      .mockImplementation(() => {});

    const result = repository.saveNotification(
      {
        title: 'Test push',
        description: 'Test description',
        chanel: 'PUSH',
        staus: 'PUSH',
        status: 'PENDING',
      },
      'user-id',
    );
    const rejection = expect(result).rejects.toBeInstanceOf(
      InternalServerErrorException,
    );

    await rejection;

    expect(typeOrmRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'ERROR' }),
    );
    expect(loggerError).toHaveBeenCalled();
  });

  it('saves successful notifications with SENT status', async () => {
    const typeOrmRepository = {
      create: vi.fn((notification: Notification) => notification),
      save: vi.fn(async (notification: Notification) => notification),
    } as unknown as Repository<Notification>;
    const strategyFactory = {
      create: vi.fn(() => ({
        sendNotifications: vi.fn().mockResolvedValue({ ok: true }),
      })),
    } as unknown as NotificationStrategyFactory;
    const userRepository = {
      findUserById: vi.fn().mockResolvedValue({ id: 'user-id' }),
    } as unknown as UserRepository;
    const repository = new NotificationRespository(
      typeOrmRepository,
      strategyFactory,
      userRepository,
    );

    await repository.saveNotification(
      {
        title: 'Test push',
        description: 'Test description',
        chanel: 'PUSH',
        staus: 'PUSH',
        status: 'PENDING',
      },
      'user-id',
    );

    expect(typeOrmRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'SENT' }),
    );
  });
});
