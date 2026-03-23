import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { AxiosExceptionFilter } from './filter/axios-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const feUrl = process.env.FE_URL

  app.use(cookieParser());
  app.enableCors({
    origin: [feUrl],
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.setGlobalPrefix("/api")

  app.useGlobalFilters(
    new AxiosExceptionFilter(),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
