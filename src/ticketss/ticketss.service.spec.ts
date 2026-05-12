import { Test, TestingModule } from '@nestjs/testing';
import { TicketssService } from './ticketss.service';

describe('TicketssService', () => {
  let service: TicketssService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TicketssService],
    }).compile();

    service = module.get<TicketssService>(TicketssService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
