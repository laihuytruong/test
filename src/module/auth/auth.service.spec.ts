import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { HexabaseService } from '../hexabase/hexabase.service';

describe('AuthService - login', () => {
  let service: AuthService;
  let hexabaseService: HexabaseService;

  const mockHexabaseService = {
    login: jest.fn(),
    logout: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: HexabaseService,
          useValue: mockHexabaseService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    hexabaseService = module.get<HexabaseService>(HexabaseService);
  });

  // Case: Happy case
  it('should call hexabaseService.login', async () => {
    const mockToken = 'abc123';
    mockHexabaseService.login.mockResolvedValue(mockToken);

    const result = await service.login('user1', '123456');

    expect(hexabaseService.login).toHaveBeenCalledWith(
      'user1',
      '123456',
    );
    expect(result).toBe(mockToken);
  });

  // Case: Error Case
  it('should throw error if hexabaseService fails', async () => {
    mockHexabaseService.login.mockRejectedValue(
      new Error('Login failed'),
    );

    await expect(
      service.login('user1', 'wrong'),
    ).rejects.toThrow('Login failed');
  });
});