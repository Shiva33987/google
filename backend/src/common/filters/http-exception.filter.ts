import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from "@nestjs/common";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<{ status: (statusCode: number) => { json: (body: unknown) => void } }>();
    const request = ctx.getRequest<{ url: string; method: string; requestId?: string }>();

    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : "Unexpected error occurred";

    response.status(status).json({
      statusCode: status,
      message,
      path: request.url,
      method: request.method,
      requestId: request.requestId,
      timestamp: new Date().toISOString()
    });
  }
}

