import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

describe('AuthController - login', () => {
  let controller: AuthController;
  let service: AuthService;

  const mockAuthService = {
    login: jest.fn(),
    logout: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  // Case: Happy case
  it('should login successfully and return token', async () => {
    const dto: LoginDto = {
      userCode: 'user1',
      password: '123456',
    };

    const mockToken = 'mock-token';
    mockAuthService.login.mockResolvedValue(mockToken);

    const result = await controller.login(dto);

    expect(service.login).toHaveBeenCalledWith('user1', '123456');
    expect(result).toEqual({
      message: 'Login successfully',
      success: true,
      token: mockToken,
    });
  });

  // Case: empty input
  it('should call service even if dto is empty', async () => {
    const dto = {} as LoginDto;

    mockAuthService.login.mockResolvedValue('token');

    await controller.login(dto);

    expect(service.login).toHaveBeenCalledWith(undefined, undefined);
  });

  // Case: Error case
  it('should throw error if login fails', async () => {
    const dto: LoginDto = {
      userCode: 'user1',
      password: 'wrong',
    };

    mockAuthService.login.mockRejectedValue(
      new Error('Invalid credentials'),
    );

    await expect(controller.login(dto)).rejects.toThrow(
      'Invalid credentials',
    );
  });
});