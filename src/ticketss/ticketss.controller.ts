import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TicketssService } from './ticketss.service';
import { CreateTicketssDto } from './dto/create-ticketss.dto';
import { UpdateTicketssDto } from './dto/update-ticketss.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('ticketss')
@Controller('ticketss')
export class TicketssController {
  constructor(private readonly ticketssService: TicketssService) {}

  @Post()
  @ApiOperation({summary: 'Create a new ticket'})
  @ApiResponse({
  status: 201,
  description: 'The ticket has been successfully created',
})
@ApiResponse({
  status: 400,
  description: 'Bad Request',
})
  create(@Body() createTicketssDto: CreateTicketssDto) {
    return this.ticketssService.create(createTicketssDto);
  }

  @Get()
  findAll() {
    return this.ticketssService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketssService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTicketssDto: UpdateTicketssDto) {
    return this.ticketssService.update(+id, updateTicketssDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ticketssService.remove(+id);
  }
}
