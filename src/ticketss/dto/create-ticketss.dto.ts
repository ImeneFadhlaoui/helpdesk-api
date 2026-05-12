import { ApiProperty } from '@nestjs/swagger';
import { TicketPriority } from "../entities/ticketss.entity";

export class CreateTicketssDto {

    @ApiProperty({
        example: 'Cannot access email',
        description: 'The title of the ticket'
    })
    title!: string;

    @ApiProperty({
        example: 'I am unable to access my email account',
        description: 'Detailed description of the issue'
    })
    description!: string;

    @ApiProperty({
        example: 'John Doe',
        description: 'Name of the person creating the ticket'
    })
    requestName!: string;

    @ApiProperty({
        enum: TicketPriority,
        example: TicketPriority.HIGH,
        description: 'Priority level of the ticket'
    })
    priority!: TicketPriority;
}