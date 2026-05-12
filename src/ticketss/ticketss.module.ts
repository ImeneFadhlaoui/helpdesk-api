import { Module } from '@nestjs/common';
import { TicketssService } from './ticketss.service';
import { TicketssController } from './ticketss.controller';

@Module({
  controllers: [TicketssController],
  providers: [TicketssService],
})
export class TicketssModule {}
