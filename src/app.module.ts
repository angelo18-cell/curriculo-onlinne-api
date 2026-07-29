import { Controller, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './config/datasoucer';
import { CandidatoModule } from './modules/candidato/candidato.module';


@Module({
  imports: [
    ConfigModule.forRoot({
  envFilePath: '.env',
  isGlobal: true
  }),
  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    useFactory: () => databaseOptions()
  }),
  CandidatoModule
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(){
    console.log('***', process.env.TEST_ENV)
  }
}
