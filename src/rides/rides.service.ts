import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ride, RideDocument, RideStatus } from './schemas/ride.schema';
import { CreateRideDto } from './dto/ride.dto';
import { DriversService } from '../drivers/drivers.service'; // To find nearby drivers

@Injectable()
export class RidesService {
    constructor(
        @InjectModel(Ride.name) private rideModel: Model<RideDocument>,
        private driversService: DriversService,
    ) { }

    async createRideRequest(riderId: string, createRideDto: CreateRideDto): Promise<Ride> {
        // Basic fare calculation (can be improved)
        const distance = this.calculateDistance(
            createRideDto.pickupLocation.lat,
            createRideDto.pickupLocation.lng,
            createRideDto.dropoffLocation.lat,
            createRideDto.dropoffLocation.lng,
        );
        const fare = this.calculateFare(distance);

        const newRide = new this.rideModel({
            rider: riderId,
            ...createRideDto,
            fare,
            distance,
            status: RideStatus.REQUESTED,
        });
        return newRide.save();
    }

    async acceptRide(rideId: string, driverId: string): Promise<Ride> {
        const ride = await this.rideModel.findById(rideId);
        if (!ride) throw new NotFoundException('Ride not found');
        if (ride.status !== RideStatus.REQUESTED) {
            throw new Error('Ride is not available');
        }

        // You might want to get the actual Driver ID document ID here
        // Assuming driverId is the UserID for now, but schema expects DriverID
        // Let's resolve the Driver Document ID first
        const driver = await this.driversService.findByUserId(driverId);
        if (!driver) throw new NotFoundException('Driver profile not found');

        ride.driver = driver as any;
        ride.status = RideStatus.ACCEPTED;
        return ride.save();
    }

    async updateStatus(rideId: string, status: RideStatus): Promise<Ride | null> {
        return this.rideModel.findByIdAndUpdate(rideId, { status }, { new: true }).populate('rider driver').exec();
    }

    async findAttemptingRides(): Promise<Ride[]> {
        return this.rideModel.find({ status: RideStatus.REQUESTED }).populate('rider').exec();
    }

    async findById(id: string): Promise<Ride> {
        const ride = await this.rideModel.findById(id).populate('rider driver').exec();
        if (!ride) {
            throw new NotFoundException(`Ride with ID ${id} not found`);
        }
        return ride;
    }

    async rateRide(rideId: string, rateDto: any): Promise<Ride> {
        // TODO: Implement rating logic
        return this.findById(rideId);
    }

    async getRideHistory(userId: string, query: any): Promise<Ride[]> {
        const { page = 1, limit = 20 } = query;
        return this.rideModel.find({ rider: userId } as any)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .exec();
    }

    // --- Helpers ---

    private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        // Haversine formula
        const R = 6371; // km
        const dLat = this.deg2rad(lat2 - lat1);
        const dLon = this.deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    private deg2rad(deg: number): number {
        return deg * (Math.PI / 180);
    }

    private calculateFare(distance: number): number {
        const baseFare = 5;
        const ratePerKm = 2;
        return Math.round((baseFare + distance * ratePerKm) * 100) / 100;
    }
}
