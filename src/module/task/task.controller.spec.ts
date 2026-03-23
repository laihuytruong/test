import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from './task.service';
import { ListParamsDto } from 'src/dto/list-params.dto';

describe('TaskController', () => {
    let controller: TaskController;
    let service: TaskService;

    const mockTaskService = {
        getListTasks: jest.fn(),
    };

    beforeEach(async () => {
        jest.clearAllMocks();

        const module: TestingModule = await Test.createTestingModule({
            controllers: [TaskController],
            providers: [
                {
                    provide: TaskService,
                    useValue: mockTaskService,
                },
            ],
        }).compile();

        controller = module.get<TaskController>(TaskController);
        service = module.get<TaskService>(TaskService);
    });

    // Case: Happy Case
    it('should return list of tasks', async () => {
        const req = { hxbToken: 'mock-token' };
        const body = { limit: 10 } as ListParamsDto;

        const mockResult = { data: [{ id: 1 }] };
        mockTaskService.getListTasks.mockResolvedValue(mockResult);

        const result = await controller.getTasks(req, body);

        expect(service.getListTasks).toHaveBeenCalledWith('mock-token', body);
        expect(result).toEqual(mockResult);
    });

    // Case: Empty body
    it('should work with empty body', async () => {
        const req = { hxbToken: 'mock-token' };
        const body = {} as ListParamsDto;

        mockTaskService.getListTasks.mockResolvedValue({ data: [] });

        const result = await controller.getTasks(req, body);

        expect(service.getListTasks).toHaveBeenCalledWith('mock-token', body);
        expect(result).toEqual({ data: [] });
    });

    // Case: Missing token
    it('should pass undefined token if not provided', async () => {
        const req = {};
        const body = {} as ListParamsDto;

        mockTaskService.getListTasks.mockResolvedValue({ data: [] });

        await controller.getTasks(req, body);

        expect(service.getListTasks).toHaveBeenCalledWith(undefined, body);
    });

    // Case: Error Case
    it('should throw error if service throws', async () => {
        const req = { hxbToken: 'mock-token' };
        const body = {} as ListParamsDto;

        mockTaskService.getListTasks.mockRejectedValue(
            new Error('Service error'),
        );

        await expect(controller.getTasks(req, body)).rejects.toThrow(
            'Service error',
        );
    });
});