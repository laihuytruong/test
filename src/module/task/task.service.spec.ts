import { Test, TestingModule } from '@nestjs/testing';
import { TaskService } from './task.service';
import { HexabaseService } from '../hexabase/hexabase.service';
import { ListParamsDto } from 'src/dto/list-params.dto';

jest.mock('src/helpers/build-payload', () => ({
    buildPayload: jest.fn(),
}));

import { buildPayload } from 'src/helpers/build-payload';

describe('TaskService', () => {
    let service: TaskService;
    let hexabaseService: HexabaseService;

    const mockHexabaseService = {
        getListTasks: jest.fn(),
    };

    beforeEach(async () => {
        jest.clearAllMocks();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TaskService,
                {
                    provide: HexabaseService,
                    useValue: mockHexabaseService,
                },
            ],
        }).compile();

        service = module.get<TaskService>(TaskService);
        hexabaseService = module.get<HexabaseService>(HexabaseService);
    });

    // ✅ Happy case
    it('should call hexabaseService with payload', async () => {
        const token = 'token';
        const dto = { limit: 10 } as ListParamsDto;

        (buildPayload as jest.Mock).mockReturnValue({ limit: 10 });

        const mockResult = { data: [] };
        mockHexabaseService.getListTasks.mockResolvedValue(mockResult);

        const result = await service.getListTasks(token, dto);

        expect(buildPayload).toHaveBeenCalledWith(dto);
        expect(hexabaseService.getListTasks).toHaveBeenCalledWith(
            token,
            { limit: 10 },
        );
        expect(result).toEqual(mockResult);
    });

    // ❗ Edge: empty dto
    it('should handle empty dto', async () => {
        const token = 'token';
        const dto = {} as ListParamsDto;

        (buildPayload as jest.Mock).mockReturnValue({});

        mockHexabaseService.getListTasks.mockResolvedValue({ data: [] });

        const result = await service.getListTasks(token, dto);

        expect(result).toEqual({ data: [] });
    });

    // ❌ Error case
    it('should throw error if hexabaseService fails', async () => {
        const token = 'token';
        const dto = {} as ListParamsDto;

        (buildPayload as jest.Mock).mockReturnValue({});

        mockHexabaseService.getListTasks.mockRejectedValue(
            new Error('API error'),
        );

        await expect(service.getListTasks(token, dto)).rejects.toThrow(
            'API error',
        );
    });
});