import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsEnum, IsOptional, Length } from 'class-validator';

export enum PaymentType {
    CARD = 'card',
    WALLET = 'wallet',
    CASH = 'cash',
}

export class CreatePaymentMethodDto {
    @ApiProperty({ enum: PaymentType, example: 'card' })
    @IsEnum(PaymentType)
    type: PaymentType;

    @ApiProperty({ required: false, example: '4242' })
    @IsOptional()
    @IsString()
    @Length(4, 4)
    cardLastFour?: string;

    @ApiProperty({ required: false, example: 'Visa' })
    @IsOptional()
    @IsString()
    cardBrand?: string;

    @ApiProperty({ required: false, example: '12/2025' })
    @IsOptional()
    @IsString()
    cardExpiry?: string;

    @ApiProperty({ required: false, default: false })
    @IsOptional()
    @IsBoolean()
    isDefault?: boolean;

    @ApiProperty({ required: false, description: 'Payment token from payment gateway' })
    @IsOptional()
    @IsString()
    cardToken?: string;
}
