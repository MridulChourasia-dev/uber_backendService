import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsOptional, IsEnum } from 'class-validator';

export class CreateEarningDto {
    @ApiProperty()
    @IsString()
    driverId: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    rideId?: string;

    @ApiProperty()
    @IsNumber()
    amount: number;

    @ApiProperty({ default: 0 })
    @IsNumber()
    commission: number;

    @ApiProperty()
    @IsNumber()
    netAmount: number;

    @ApiProperty({ enum: ['pending', 'processed', 'paid'], default: 'pending' })
    @IsOptional()
    @IsEnum(['pending', 'processed', 'paid'])
    payoutStatus?: string;
}
