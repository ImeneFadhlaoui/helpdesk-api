import { ApiProperty } from "@nestjs/swagger";

export enum TicketPriority {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High',
}
export enum TicketsStatus {
    OPEN = 'Open',
    IN_PROGRESS = 'IN Progress',
    RESOLVED = 'Resolved',
    CLOSED = 'Closed',
}

export class Ticketss {
    @ApiProperty({
        example: 1,
        description: 'The unique identifier of the ticket'
    })
    id!: number;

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
        description: 'Name of the person who created the ticket'
    })
    requestName!: string;

    @ApiProperty({
        enum: TicketPriority,
        example: TicketPriority.HIGH,
        description: 'Priority level of the ticket'
    })
    priority!: TicketPriority;

    @ApiProperty({
        enum: TicketsStatus,
        example: TicketsStatus.OPEN,
        description: 'Current status of the ticket'
    })
    status!: TicketsStatus;

    @ApiProperty({
        example: '2026-05-05T10:00:00.000Z',
        description: 'Date when the ticket was created'
    })
    created_at!: Date;

    @ApiProperty({
        example: '2026-05-05T12:00:00.000Z',
        description: 'Date when the ticket was last updated'
    })
    update_at!: Date;
}