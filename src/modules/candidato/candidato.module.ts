import { Module } from '@nestjs/common';
import { CandidatoController } from './candidato.controller';

@Module({
  controllers: [CandidatoController]
})
export class CandidatoModule {}
