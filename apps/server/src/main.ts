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
    .setTitle('crux api')
    .setDescription('crux docs')
    .setVersion('1.0')
    .addTag('user')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // http://localhost:3000/api-docs
  SwaggerModule.setup('api-docs', app, document);
  
  // validation
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
