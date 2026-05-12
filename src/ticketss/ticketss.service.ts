import { Injectable } from '@nestjs/common';
import { CreateTicketssDto } from './dto/create-ticketss.dto';
import { UpdateTicketssDto } from './dto/update-ticketss.dto';

@Injectable()
export class TicketssService {
  create(createTicketssDto: CreateTicketssDto) {
    return 'This action adds a new ticketss';
  }

  findAll() {
    return `This action returns all ticketss`;
  }

  findOne(id: number) {
    return `This action returns a #${id} ticketss`;
  }

  update(id: number, updateTicketssDto: UpdateTicketssDto) {
    return `This action updates a #${id} ticketss`;
  }

  remove(id: number) {
    return `This action removes a #${id} ticketss`;
  }
}
