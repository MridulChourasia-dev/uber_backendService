import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateRideDto {
    @IsNotEmpty()
    pickupLocation: {
        address: string;
        lat: number;
        lng: number;
    };

    @IsNotEmpty()
    dropoffLocation: {
        address: string;
        lat: number;
        lng: number;
    };
}

export class UpdateRideStatusDto {
    @IsNotEmpty()
    @IsString()
    status: string;
}
