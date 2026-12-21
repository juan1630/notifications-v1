import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

const mockResponse = {
  userFound: {
    id: 10,
    fullName: 'Jose P.',
    email: 'jose3@gmail.com',
    password: 'Abc-123',
    phoneNumber: '7352655279',
    isActive: true,
  },
  token: 'valid token',
};

const rejectedValuePassword = {
  message: [
    'password must be longer than or equal to 7 characters',
    'password must be a string',
  ],
  error: 'Bad Request',
  statusCode: 400,
};

const rejecteValueUserNotFound = {
  message: 'User not found',
  statusCode: 400,
};

const create = vi.fn().mockResolvedValue(mockResponse);

describe('UsersController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: { create },
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  beforeEach(() => {
    vi.resetAllMocks();
    create.mockResolvedValue(mockResponse);
  });

  it('/auth/login - (POST) - valid data', () => {
    create.mockResolvedValue(mockResponse);
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'jose3@gmail.com',
        password: 'Abc-123',
      })
      .expect(201)
      .expect(mockResponse);
  });

  it('/auth/login - (POST) - should return an erro if dont send a password', () => {
    create.mockRejectedValue(rejectedValuePassword);
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'jose3@gmail.com',
      })
      .expect(400)
      .expect({
        message: [
          'password must be longer than or equal to 7 characters',
          'password must be a string',
        ],
        error: 'Bad Request',
        statusCode: 400,
      });
  });

  it('/auth/login - (POST) - should return an error 400 if there is no register email', () => {
    create.mockRejectedValue(rejecteValueUserNotFound);
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'jose1235645656@gmail.com',
        password: 'Abc-123',
      })
      .expect(400)
      .expect(rejecteValueUserNotFound);
  });

  afterAll(async () => {
    await app?.close();
  });
});
