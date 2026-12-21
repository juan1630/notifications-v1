import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service.js';
import { UserRepository } from './repository/users.repository.js';
import { EcryptAdapter } from './adaptares/encrypt.adapter.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: UserRepository,
          useValue: {},
        },
        {
          provide: EcryptAdapter,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
