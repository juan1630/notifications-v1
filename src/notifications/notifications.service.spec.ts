import { Test, TestingModule } from '@nestjs/testing';
import { NotificationsService } from './notifications.service.js';
import { NotificationRespository } from './repository/notifications.repository.js';
import { ValidateStrategyFactory } from './validateSenderstrategy/validateStrategy.factory.js';

describe('NotificationsService', () => {
  let service: NotificationsService;
  const getAll = vi.fn();
  const findById = vi.fn();
  const deleteMock = vi.fn();

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationsService,
        {
          provide: NotificationRespository,
          useValue: { getAll, findById, delete:deleteMock },
        },
        {
          provide: ValidateStrategyFactory,
          useValue: { validate: vi.fn() },
        },
      ],
    }).compile();

    service = module.get<NotificationsService>(NotificationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call getAll method from notifications repository', async () => {
    const userId = '2312123';
    getAll.mockResolvedValue([]);

    await service.findAll(userId);

    expect(getAll).toHaveBeenCalledOnce();
    expect(getAll).toHaveBeenCalledWith(userId);
  });

  it('should call findById method from repository', async () => {
    const notificationId = '8';
    findById.mockResolvedValue({
      id: 8,
      title: 'Test -----------------',
      description: 'test 1 description',
      chanel: 'SMS',
      status: 'PENDING',
      createdAt: '2026-12-18T05:37:21.789Z',
    });

    await service.findOne(notificationId);

    expect(findById).toHaveBeenCalled();
    expect(findById).toHaveBeenCalledWith(notificationId);
  });

    it('should call remove method from repository', async () => {
    const notificationId = '8';
    deleteMock.mockResolvedValue(true);

    const responseMock =await service.remove(notificationId);

    expect(deleteMock).toHaveBeenCalled();
    expect(deleteMock).toHaveBeenCalledWith(notificationId);
    expect(responseMock).toBe(true);
  });
});
