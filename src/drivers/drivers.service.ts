import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Driver, DriverDocument } from './schemas/driver.schema';
import { CreateDriverDto, UpdateDriverLocationDto } from './dto/driver.dto';
import { User } from '../users/schemas/user.schema';

@Injectable()
export class DriversService {
    constructor(
        @InjectModel(Driver.name) private driverModel: Model<DriverDocument>,
    ) { }

    async create(user: User, createDriverDto: CreateDriverDto): Promise<Driver> {
        const createdDriver = new this.driverModel({
            user: user,
            ...createDriverDto,
            location: { type: 'Point', coordinates: [0, 0] }, // Default location
        });
        return createdDriver.save();
    }

    async findByUserId(userId: string): Promise<Driver | null> {
        return this.driverModel.findOne({ user: new Types.ObjectId(userId) } as any).populate('user', '-password').exec();
    }

    async updateLocation(userId: string, locationDto: UpdateDriverLocationDto): Promise<Driver | null> {
        return this.driverModel.findOneAndUpdate(
            { user: new Types.ObjectId(userId) } as any,
            {
                location: {
                    type: 'Point',
                    coordinates: [locationDto.longitude, locationDto.latitude],
                },
            },
            { new: true },
        ).exec() as any;
    }

    async toggleStatus(userId: string, isOnline: boolean): Promise<Driver | null> {
        return this.driverModel.findOneAndUpdate(
            { user: new Types.ObjectId(userId) } as any,
            { isOnline },
            { new: true },
        ).exec() as any;
    }

    async findNearby(latitude: number, longitude: number, maxDistance: number = 5000): Promise<Driver[]> {
        return this.driverModel.find({
            isOnline: true,
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [longitude, latitude],
                    },
                    $maxDistance: maxDistance,
                },
            },
        }).populate('user', 'firstName lastName phone profileImageUrl rating').exec();
    }
}
