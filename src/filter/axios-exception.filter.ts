import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { AxiosError } from 'axios';

@Catch(AxiosError)
export class AxiosExceptionFilter implements ExceptionFilter {
  private extractMessage(err: AxiosError): string {
    const data: any = err.response?.data;

    if (data) {
      if (typeof data === 'string') return data;
      if (Array.isArray(data?.message)) return data.message.join('; ');
      if (data?.message) return data.message as string;
      if (data?.error) return data.error as string;
    }
    return err.response?.statusText || err.message || 'Upstream error';
  }

  catch(exception: AxiosError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    const status = exception.response?.status ?? HttpStatus.BAD_GATEWAY; 
    const message = this.extractMessage(exception);

    res.status(status).json({
      statusCode: status,
      error: HttpStatus[status] || 'Error',
      message
    });
  }
}
``