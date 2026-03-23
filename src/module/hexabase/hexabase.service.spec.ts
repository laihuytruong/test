import { Test, TestingModule } from '@nestjs/testing';
import { HexabaseService } from './hexabase.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { of, throwError } from 'rxjs';
import { UnauthorizedException } from '@nestjs/common';
import FormData from 'form-data';

describe('HexabaseService', () => {
    let service: HexabaseService;
    let httpService: HttpService;
    let configService: ConfigService;

    const mockHttpService = {
        post: jest.fn(),
    };

    const mockConfigService = {
        get: jest.fn((key: string) => {
            const map = {
                HXB_APP_ID: 'app-id',
                HXB_DATASTORE_TASK_ID: 'task-ds',
                HXB_DATASTORE_PROJECT_ID: 'project-ds',
                HXB_DATASTORE_STATUS_ID: 'status-ds',
            };
            return map[key];
        }),
    };

    beforeEach(async () => {
        jest.clearAllMocks();

        const module: TestingModule = await Test.createTestingModule({
            providers: [
                HexabaseService,
                { provide: HttpService, useValue: mockHttpService },
                { provide: ConfigService, useValue: mockConfigService },
            ],
        }).compile();

        service = module.get<HexabaseService>(HexabaseService);
        httpService = module.get<HttpService>(HttpService);
        configService = module.get<ConfigService>(ConfigService);
    });

    //  LOGIN 

    it('should login successfully and return token', async () => {
        const mockResponse = { data: { token: 'abc123' } };

        mockHttpService.post.mockReturnValue(of(mockResponse));

        const result = await service.login('user', 'pass');

        expect(httpService.post).toHaveBeenCalledWith('/api/v0/login', {
            user_code: 'user',
            password: 'pass',
        });
        expect(result).toBe('abc123');
    });

    it('should throw UnauthorizedException when login fails', async () => {
        const error = {
            response: { data: 'Invalid credentials' },
        };

        mockHttpService.post.mockReturnValue(
            throwError(() => error),
        );

        await expect(service.login('user', 'wrong')).rejects.toThrow(
            UnauthorizedException,
        );
    });

    //  LOGOUT 

    it('should call logout API', async () => {
        mockHttpService.post.mockReturnValue(of({}));

        await service.logout('token');

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/users/logout',
            {},
            {
                headers: { Authorization: 'Bearer token' },
            },
        );
    });

    //  GET TASKS 

    it('should get list tasks', async () => {
        const mockResponse = { data: { items: [] } };

        mockHttpService.post.mockReturnValue(of(mockResponse));

        const result = await service.getListTasks('token', {});

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/applications/app-id/datastores/task-ds/items/search',
            {},
            {
                headers: { Authorization: 'Bearer token' },
            },
        );

        expect(result).toEqual(mockResponse.data);
    });

    //  GET PROJECTS 

    it('should get list projects', async () => {
        const mockResponse = { data: { items: [] } };

        mockHttpService.post.mockReturnValue(of(mockResponse));

        const result = await service.getListProjects('token', {});

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/applications/app-id/datastores/project-ds/items/search',
            {},
            {
                headers: { Authorization: 'Bearer token' },
            },
        );

        expect(result).toEqual(mockResponse.data);
    });

    //  GET STATUS 
    it('should get list status', async () => {
        const mockResponse = { data: { items: [] } };

        mockHttpService.post.mockReturnValue(of(mockResponse));

        const result = await service.getListStatus('token', {});

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/applications/app-id/datastores/status-ds/items/search',
            {},
            {
                headers: { Authorization: 'Bearer token' },
            },
        );

        expect(result).toEqual(mockResponse.data);
    });

    //  UPLOAD FILE
    it('should upload file to hexabase', async () => {
        const mockResponse = { data: { file_id: 'new-file-id' } };
        mockHttpService.post.mockReturnValue(of(mockResponse));

        const fileBuffer = Buffer.from('abc');

        const result = await service.uploadFile('token', 'Book1.xlsx', fileBuffer);

        const [url, body, config] = (httpService.post as unknown as jest.Mock).mock.calls[0];

        expect(url).toBe('/api/v0/files');
        expect(body).toBeInstanceOf(FormData);

        expect(config).toEqual(
            expect.objectContaining({
                headers: expect.objectContaining({
                    Authorization: 'Bearer token',
                    'content-type': expect.stringContaining('multipart/form-data'),
                }),
            }),
        );

        expect(result).toEqual(mockResponse.data);
    });

    //  CREATE ITEM
    it('should create item in task datastore', async () => {
        const mockResponse = { data: { item_id: 'new-id' } };
        mockHttpService.post.mockReturnValue(of(mockResponse));

        const item = {
            UploadUser: 'Test',
            StatusImport: '08a0f48d-c9a3-40ac-84fa-64d9977ce845',
            DataFile: ['69c0bb7b4225c93a0ba3b260'],
            DataFileName: 'Book1(Sheet1)',
            UserAttributeLookUp: '64ef122c57923807c04666b8',
            TotalTaskImport: 1,
            UploadDate: '2026-03-23T11:06:04Z',
        };

        const result = await service.createItem('token', item);

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/applications/app-id/datastores/task-ds/items/new',
            {
                item,
                return_item_result: true,
            },
            {
                headers: { Authorization: 'Bearer token' },
            },
        );

        expect(result).toEqual(mockResponse.data);
    });

    it('should create item with action_id and options', async () => {
        const mockResponse = { data: { item_id: 'new-id' } };
        mockHttpService.post.mockReturnValue(of(mockResponse));

        const item = { UploadUser: 'Test' };
        const result = await service.createItem('token', item, {
            actionId: 'action-1',
            returnItemResult: false,
            returnDisplayId: true,
        });

        expect(httpService.post).toHaveBeenCalledWith(
            '/api/v0/applications/app-id/datastores/task-ds/items/new',
            {
                action_id: 'action-1',
                item,
                return_item_result: false,
                return_display_id: true,
            },
            {
                headers: { Authorization: 'Bearer token' },
            },
        );

        expect(result).toEqual(mockResponse.data);
    });

    //  CREATE ITEM - Error case
    it('should throw error if createItem API fails', async () => {
        mockHttpService.post.mockReturnValue(
            throwError(() => new Error('API error')),
        );

        await expect(service.createItem('token', { UploadUser: 'Test' })).rejects.toThrow(
            'API error',
        );
    });

    // Case: Error case
    it('should throw error if API fails', async () => {
        mockHttpService.post.mockReturnValue(
            throwError(() => new Error('API error')),
        );

        await expect(service.getListTasks('token', {})).rejects.toThrow(
            'API error',
        );
    });
});