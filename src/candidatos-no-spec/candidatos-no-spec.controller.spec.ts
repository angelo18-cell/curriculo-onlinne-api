import { Test, TestingModule } from '@nestjs/testing';
import { CandidatosNoSpecController } from './candidatos-no-spec.controller';

describe('CandidatosNoSpecController', () => {
  let controller: CandidatosNoSpecController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CandidatosNoSpecController],
    }).compile();

    controller = module.get<CandidatosNoSpecController>(CandidatosNoSpecController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
