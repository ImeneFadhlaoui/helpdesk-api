import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketssModule } from './ticketss/ticketss.module';

@Module({
  imports: [TicketssModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
