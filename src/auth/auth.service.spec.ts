import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { JwtAdapter } from './adapters/jwt.adapter.js';
import { EcryptAdapter } from '../users/adaptares/encrypt.adapter.js';
import { LoginRepository } from './repository/login.repository.js';

const findUserByEmail = vi.fn();
const comparePassword = vi.fn();
const createToken = vi.fn();

const validCredentials = {
  email: 'jose3@gmail.com',
  password: 'Abc-123',
};
const userFound = {
  id: 'user-id',
  email: validCredentials.email,
  password: 'hashed-password',
  fullName: 'Jose',
  phoneNumber: '555555555',
  isActive: true,
};
const token = 'valid-token';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    vi.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: LoginRepository,
          useValue: { findUserByEmail },
        },
        {
          provide: EcryptAdapter,
          useValue: { comparePassword },
        },
        {
          provide: JwtAdapter,
          useValue: { createToken },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return a token for valid credentials', async () => {
    findUserByEmail.mockResolvedValue(userFound);
    comparePassword.mockReturnValue(true);
    createToken.mockReturnValue(token);

    await expect(service.create(validCredentials)).resolves.toEqual({
      userFound,
      token,
    });

    expect(findUserByEmail).toHaveBeenCalledWith(validCredentials.email);
    expect(comparePassword).toHaveBeenCalledWith(
      validCredentials.password,
      userFound.password,
    );
    expect(createToken).toHaveBeenCalledWith(userFound.id);
  });

  it('should throw an error if thewre is an invalid email', async () => {
    const invalidCredentials = {
      email: 'test@test.com',
      password: '56455656',
    };
    findUserByEmail.mockResolvedValue(null);

    await expect(service.create(invalidCredentials)).rejects.toThrow(
      'User not found',
    );
    expect(findUserByEmail).toHaveBeenCalledWith(invalidCredentials.email);
  });
});
