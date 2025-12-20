import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Driver } from '../../drivers/schemas/driver.schema';

export type RideDocument = Ride & Document;

export enum RideStatus {
    REQUESTED = 'REQUESTED',
    ACCEPTED = 'ACCEPTED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

@Schema({ timestamps: true })
export class Ride {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    rider: User;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Driver' })
    driver: Driver;

    @Prop({
        type: {
            address: String,
            lat: Number,
            lng: Number,
        },
        required: true,
    })
    pickupLocation: {
        address: string;
        lat: number;
        lng: number;
    };

    @Prop({
        type: {
            address: String,
            lat: Number,
            lng: Number,
        },
        required: true,
    })
    dropoffLocation: {
        address: string;
        lat: number;
        lng: number;
    };

    @Prop({ type: String, required: true })
    vehicleType: string;

    @Prop({
        required: true,
        enum: RideStatus,
        default: RideStatus.REQUESTED
    })
    status: RideStatus;

    @Prop()
    fare: number;

    @Prop()
    distance: number; // in km

    @Prop()
    duration: number; // in minutes

    @Prop({
        type: {
            riderRating: { type: Number, min: 1, max: 5 },
            driverRating: { type: Number, min: 1, max: 5 },
            riderFeedback: String,
            driverFeedback: String,
        }
    })
    ratings: {
        riderRating: number;
        driverRating: number;
        riderFeedback: string;
        driverFeedback: string;
    };

    @Prop({
        type: {
            method: String,
            status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' }
        }
    })
    payment: {
        method: string;
        status: string;
    };

    @Prop({
        type: {
            cancelledBy: { type: String, enum: ['rider', 'driver'] },
            reason: String
        }
    })
    cancellation: {
        cancelledBy: string;
        reason: string;
    };

    @Prop()
    startedAt: Date;

    @Prop()
    completedAt: Date;
}

export const RideSchema = SchemaFactory.createForClass(Ride);
