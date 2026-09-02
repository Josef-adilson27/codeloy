// filters/all-exceptions.filter.ts
import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // Определяем статус код
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    // Определяем сообщение об ошибке
    let message: string;
    let errorDetails: any = null;

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();
      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else {
        message = (exceptionResponse as any).message || exception.message;
        errorDetails = (exceptionResponse as any).error;
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    } else {
      message = 'Internal server error';
    }

    //  ИСПРАВЛЕНО: разное логирование для разных статусов
    if (status >= 500) {
      // Серверные ошибки (500-599) - логируем как ERROR
      this.logger.error(
        `${request.method} ${request.url} - Status: ${status} - Message: ${message}`,
        exception instanceof Error ? exception.stack : '',
      );
    } else if (status >= 400) {
      // Клиентские ошибки (400-499) - логируем как WARNING
      this.logger.warn(
        `${request.method} ${request.url} - Status: ${status} - Message: ${message}`,
      );
    } else {
      // Информационные статусы - логируем как DEBUG или LOG
      this.logger.log(
        `${request.method} ${request.url} - Status: ${status} - Message: ${message}`,
      );
    }
    
    // Отправляем форматированный ответ
    response.status(status).json({
      success: false,
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message: status === HttpStatus.INTERNAL_SERVER_ERROR 
        ? 'Internal server error' 
        : message,
      ...(errorDetails && { error: errorDetails }),
    });
  }
}