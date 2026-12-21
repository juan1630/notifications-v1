import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';

import { App } from 'supertest/types.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

const mockResponse = {
  id: '1',
  fullName: 'Test User',
  phoneNumber: '555555555',
  email: 'jose@gmail.com',
  isActive: true,
};

const rejectedMockData = {
  message: 'Internal Server Error',
  statusCode: 500,
};

const findOne = vi.fn().mockResolvedValue(mockResponse);
const create = vi.fn().mockReturnValue(mockResponse);

describe('UsersController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: { findOne, create },
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });


  beforeEach(() => {
    vi.resetAllMocks();
    create.mockResolvedValue(mockResponse)
  })

  it('/users/1 - (GET) - valid id', () => {
    findOne.mockResolvedValue(mockResponse)
    return request(app.getHttpServer())
      .get('/users/1')
      .expect(200)
      .expect(mockResponse);
  });

  it('/users/:id - (GET) with invalid ID', async () => {
    findOne.mockRejectedValue({
      message: 'Internal Server Error',
      statusCode: 500,
    });
    return request(app.getHttpServer())
      .get('/users/1000000')
      .expect(500)
      .expect({
        message: 'Internal Server Error',
        statusCode: 500,
      });
  });

  it('/users - (POST) should create correctly a new user', async () => {
    create.mockReturnValue(mockResponse);
    return request(app.getHttpServer())
      .post('/users')
      .send({
        email: 'jose7@gmail.com',
        fullName: 'Jose P.',
        password: 'Abc-123',
        phoneNumber: '7352655279',
      })
      .expect(201)
      .expect(mockResponse);
  });

  it('/users - (POST) should throw an error if there is not valid data', async () => {

    const badResponse = {
      message: [
        'fullName must be longer than or equal to 1 characters',
        'fullName must be a string',
        'email must be longer than or equal to 5 characters',
        'email must be a string',
        'email must be an email',
        'password must be longer than or equal to 7 characters',
        'password must be a string',
        'phoneNumber must be a string',
      ],
      error: 'Bad Request',
      statusCode: 400,
    }
    return request(app.getHttpServer())
      .post('/users')
      .send({})
      .expect(400)
      .expect(badResponse);
  });

    it('/users - (POST) should throw an error if there is not email in the reponse body', async () => {

    const badResponse = {
      message: [
        'email must be longer than or equal to 5 characters',
        'email must be a string',
        'email must be an email',
      ],
      error: 'Bad Request',
      statusCode: 400,
    }
    return request(app.getHttpServer())
      .post('/users')
      .send({
        fullName: 'Jose G.',
        phoneNumber: "7352655279",
        password:"password"
      })
      .expect(400)
      .expect(badResponse);
  });

  afterAll(async () => {
    await app?.close();
  });
});
