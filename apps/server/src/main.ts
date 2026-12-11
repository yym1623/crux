import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule, ObserveInstrument } from './app.module.js';

// swagger
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';


async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Swagger docs settings
  const config = new DocumentBuilder()
    .setTitle('crux')
    .setDescription('crux docs')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // http://localhost:3000/api-docs
  SwaggerModule.setup('api-docs', app, document);
  
  // validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,              // DTO에 없는 필드는 자동 제거
      forbidNonWhitelisted: true,   // DTO에 없는 필드가 오면 400 에러
      transform: true,              // 요청 데이터를 DTO 클래스 인스턴스로 변환 + 타입 변환
    }),
  )

  await app.listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
}
await bootstrap();
