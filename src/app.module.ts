import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CandidatosModule } from './candidatos/candidatos.module';
import { CandidatosNoSpecController } from './candidatos-no-spec/candidatos-no-spec.controller';

@Module({
  imports: [CandidatosModule],
  controllers: [AppController, CandidatosNoSpecController],
  providers: [AppService],
})
export class AppModule {}
