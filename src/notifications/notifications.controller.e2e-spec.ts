import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { NotificationsService } from './notifications.service.js';
import { NotificationsController } from './notifications.controller.js';
import { JwtAdapter } from '../auth/adapters/jwt.adapter.js';

const mockResolvedValue = [
  {
    id: 8,
    title: 'Test -----------------',
    description: 'test 1 description',
    chanel: 'SMS',
    status: 'PENDING',
    createdAt: '2026-12-18T05:37:21.789Z',
  },
  {
    id: 14,
    title: 'Test Test',
    description: 'test 2 description',
    chanel: 'email',
    status: 'PENDING',
    createdAt: '2026-12-18T23:56:57.637Z',
  },
];

const validate = vi.fn().mockReturnValue({ payload: 'user-id' });
const findAll = vi.fn().mockResolvedValue(mockResolvedValue);
const update = vi.fn().mockResolvedValue('true');
const remove = vi.fn().mockResolvedValue('true');
const findOne = vi.fn().mockResolvedValue({
  id: 10,
  title: 'Test Test',
  description: 'test 2 description',
  chanel: 'PUSH',
  status: 'PENDING',
  createdAt: '2026-12-18T23:50:18.758Z',
});
const create = vi.fn().mockResolvedValue({
  id: 54,
  title: 'Test ----',
  description: 'test 2 description',
  chanel: 'push',
  sendTo: 'user@example.com',
  status: 'SENT',
  user: {
    id: 10,
  },
  createdAt: '2026-12-21T05:44:06.264Z',
});

const notificationsServiceMock = {
  findAll,
  update,
  remove,
  findOne,
  create,
};

describe('UsersController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [NotificationsController],
      providers: [
        {
          provide: NotificationsService,
          useValue: notificationsServiceMock,
        },
        {
          provide: JwtAdapter,
          useValue: { validate },
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('/notifications - (GET) - should return correctly values', () => {
    return request(app.getHttpServer())
      .get('/notifications')
      .set('Authorization', 'Bearer valid-token')
      .expect(200)
      .expect(mockResolvedValue);
  });

  it('/notifications - (GET) - should return forbidden error when token is not set', () => {
    return request(app.getHttpServer())
      .get('/notifications')
      .expect(403)
      .expect({
        message: 'you need to be a user',
        error: 'Forbidden',
        statusCode: 403,
      });
  });

  it('/notificatios/:id - (GET) - should return an specific notification by ID ', () => {
    return request(app.getHttpServer())
      .get('/notifications/10')
      .set('Authorization', 'Bearer valid-token')
      .expect(200)
      .expect({
        id: 10,
        title: 'Test Test',
        description: 'test 2 description',
        chanel: 'PUSH',
        status: 'PENDING',
        createdAt: '2026-12-18T23:50:18.758Z',
      });
  });

  it('/notificatios/:id - (GET) - should throw not found error if there is an invalid ID ', () => {
    findOne.mockRejectedValue({
      message: 'Not Found',
      statusCode: 404,
    });
    return request(app.getHttpServer())
      .get('/notifications/1015565')
      .set('Authorization', 'Bearer valid-token')
      .expect(404)
      .expect({
        message: 'Not Found',
        statusCode: 404,
      });
  });

  it('/notifications/:id - (PATCH) - should update correctly the title in teh notification', () => {
    return request(app.getHttpServer())
      .patch('/notifications/53')
      .set('Authorization', 'Bearer valid-token')
      .send({
        title: 'New title form patch method',
      })
      .expect(200)
      .expect('true');
  });

  it('/notificatios/:id - (PATCH) - should throw an error if there is not token', () => {
    return request(app.getHttpServer())
      .patch('/notifications/53')
      .send({
        title: 'New title form patch method',
      })
      .expect(403)
      .expect({
        message: 'you need to be a user',
        error: 'Forbidden',
        statusCode: 403,
      });
  });

  it('/notificatios/:id - (DELETE) - should delete an element', () => {
    return request(app.getHttpServer())
      .delete('/notifications/52')
      .set('Authorization', 'Bearer valid-token')
      .expect(200)
      .expect('true');
  });

  it('/notificatios/:id - (DELETE) - should throw an error if the ID is invalid', () => {
    remove.mockRejectedValue({
      message: 'Not Found',
      statusCode: 404,
    });
    return request(app.getHttpServer())
      .delete('/notifications/522222')
      .set('Authorization', 'Bearer valid-token')
      .expect(404)
      .expect({
        message: 'Not Found',
        statusCode: 404,
      });
  });

  it('/notificatios - (POST) - should create a notification', () => {
    return request(app.getHttpServer())
      .post('/notifications')
      .send({
        title: 'Test ----',
        description: 'test 2 description',
        sendTo: 'user@example.com',
        chanel: 'push',
      })
      .set('Authorization', 'Bearer valid-token')
      .expect(201)
      .expect({
        id: 54,
        title: 'Test ----',
        description: 'test 2 description',
        chanel: 'push',
        sendTo: 'user@example.com',
        status: 'SENT',
        user: {
          id: 10,
        },
        createdAt: '2026-12-21T05:44:06.264Z',
      });
  });

  it('/notificatios - (POST) - should throw an error if there is not channel in the request', () => {
    return request(app.getHttpServer())
      .post('/notifications')
      .send({
        title: 'Test ----',
        description: 'test 2 description',
        sendTo: 'user@example.com',
      })
      .set('Authorization', 'Bearer valid-token')
      .expect(400)
      .expect({
        message: [
          'chanel must be longer than or equal to 3 characters',
          'chanel must be a string',
        ],
        error: 'Bad Request',
        statusCode: 400,
      });
  });

  it('/notificatios - (POST) - should have called notificationsService one time', async () => {
    return request(app.getHttpServer())
      .post('/notifications')
      .send({
        title: 'Test ----',
        description: 'test 2 description',
        chanel: 'push',
        sendTo: 'user@example.com',
      })
      .set('Authorization', 'Bearer valid-token')
      .expect(201)
      .then(() => {
        expect(create).toHaveBeenCalledOnce();
        expect(create).toHaveBeenCalledWith(
          {
            title: 'Test ----',
            description: 'test 2 description',
            chanel: 'push',
            sendTo: 'user@example.com',
          },
          'user-id',
        );
      });
  });

  afterAll(async () => {
    await app?.close();
  });
});
