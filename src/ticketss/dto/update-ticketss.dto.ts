import { PartialType, ApiProperty } from '@nestjs/swagger';
import { CreateTicketssDto } from './create-ticketss.dto';
import { TicketsStatus } from '../entities/ticketss.entity';

export class UpdateTicketssDto extends PartialType(CreateTicketssDto) {

    @ApiProperty({
        enum: TicketsStatus,
        example: TicketsStatus.IN_PROGRESS,
        description: 'Updated status of the ticket'
    })
    status!: TicketsStatus;
}