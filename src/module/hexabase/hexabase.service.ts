import { HttpService } from '@nestjs/axios';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { stripUndefined } from 'src/helpers/build-payload';
import FormData from 'form-data';

@Injectable()
export class HexabaseService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService
  ) { }

  async login(userCode: string, password: string) {
    try {
      const { data } = await firstValueFrom(
        this.httpService.post('/api/v0/login', { user_code: userCode, password })
      )
      return data?.token as string
    } catch (error) {
      const err = error as AxiosError
      throw new UnauthorizedException(err.response?.data ?? 'Login Failed!')
    }
  }

  async logout(token: string) {
    await firstValueFrom(
      this.httpService.post(
        '/api/v0/users/logout',
        {},
        { headers: { Authorization: `Bearer ${token}` } },
      ),
    );
  }

  async getListTasks(token: string, payload: Record<string, any> = {}) {
    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_TASK_ID');

    const url = `/api/v0/applications/${appId}/datastores/${dsId}/items/search`;

    const { data } = await firstValueFrom(
      this.httpService.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
    return data;
  }

  async getListProjects(token: string, payload: Record<string, any> = {}) {
    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_PROJECT_ID');

    const url = `/api/v0/applications/${appId}/datastores/${dsId}/items/search`;

    const { data } = await firstValueFrom(
      this.httpService.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
    return data;
  }

  async getListStatus(token: string, payload: Record<string, any> = {}) {
    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_STATUS_ID');

    const url = `/api/v0/applications/${appId}/datastores/${dsId}/items/search`;

    const { data } = await firstValueFrom(
      this.httpService.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
    return data;
  }

  async getListImportTaskManagement(token: string, payload: Record<string, any> = {}) {
    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_IMPORT_TASK_MANAGEMENT_ID');

    const url = `/api/v0/applications/${appId}/datastores/${dsId}/items/search`;

    const { data } = await firstValueFrom(
      this.httpService.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
    return data;
  }

  async getFile(token: string, fileId: string) {
    const url = `/api/v0/files/${fileId}`;

    const { data } = await firstValueFrom(
      this.httpService.get(url, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'arraybuffer',
      }),
    );
    return data;
  }

  async uploadFile(token: string, filename: string, fileBuffer: Buffer) {
    const form = new FormData();
    form.append('filename', filename);
    form.append('file', fileBuffer, { filename });

    const { data } = await firstValueFrom(
      this.httpService.post('/api/v0/files', form, {
        headers: {
          Authorization: `Bearer ${token}`,
          ...form.getHeaders(),
        },
      }),
    );

    return data;
  }

  async createItem(
    token: string,
    item: Record<string, any>
  ) {
    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_IMPORT_TASK_MANAGEMENT_ID');
    const url = `/api/v0/applications/${appId}/datastores/${dsId}/items/new`;

    const payload = stripUndefined({
      item
    });

    const { data } = await firstValueFrom(
      this.httpService.post(url, payload, {
        headers: { Authorization: `Bearer ${token}` },
      }),
    );

    return data;
  }

  async importTask(token: string, filename: string, fileBuffer: Buffer, keyFieldDisplayId: string) {
    const form = new FormData();
    form.append('filename', filename);
    form.append('file', fileBuffer, { filename });
    form.append('key_field_displayid', keyFieldDisplayId);

    const appId = this.configService.get<string>('HXB_APP_ID');
    const dsId = this.configService.get<string>('HXB_DATASTORE_TASK_ID');

    const url = `/api/v0/applications/${appId}/datastores/${dsId}/import`;

    const { data } = await firstValueFrom(
      this.httpService.post(url, form, {
        headers: {
          Authorization: `Bearer ${token}`,
          ...form.getHeaders(),
        },
      }),
    );

    return data;
  }

  async getResultImportTask(token: string, tempDatastoreId: string) {
    const dsId = this.configService.get<string>('HXB_DATASTORE_TASK_ID');

    const url = `/api/v0/datastores/${dsId}/import/${tempDatastoreId}`;

    const { data } = await firstValueFrom(
      this.httpService.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        },
      }),
    );

    return data;
  }
}
