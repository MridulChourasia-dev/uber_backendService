import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateDriverDto {
    @IsNotEmpty()
    @IsString()
    vehicleMake: string;

    @IsNotEmpty()
    @IsString()
    vehicleModel: string;

    @IsNotEmpty()
    @IsNumber()
    vehicleYear: number;

    @IsNotEmpty()
    @IsString()
    vehicleColor: string;

    @IsNotEmpty()
    @IsString()
    licensePlate: string;
}

export class UpdateDriverLocationDto {
    @IsNotEmpty()
    @IsNumber()
    latitude: number;

    @IsNotEmpty()
    @IsNumber()
    longitude: number;
}
