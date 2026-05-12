import { Test, TestingModule } from '@nestjs/testing';
import { TicketssController } from './ticketss.controller';
import { TicketssService } from './ticketss.service';

describe('TicketssController', () => {
  let controller: TicketssController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TicketssController],
      providers: [TicketssService],
    }).compile();

    controller = module.get<TicketssController>(TicketssController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
