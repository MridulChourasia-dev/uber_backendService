import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type DriverDocument = Driver & Document;

@Schema({ timestamps: true })
export class Driver {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true, unique: true })
    user: User;

    @Prop({ required: true })
    vehicleMake: string;

    @Prop({ required: true })
    vehicleModel: string;

    @Prop({ required: true })
    vehicleYear: number;

    @Prop({ required: true })
    vehicleColor: string;

    @Prop({ required: true, unique: true })
    licensePlate: string;

    @Prop({ default: false })
    isOnline: boolean;

    @Prop({
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            index: '2dsphere',
        },
    })
    location: {
        type: string;
        coordinates: number[];
    };


    @Prop({ default: 0 })
    totalEarnings: number;

    @Prop({ default: 0 })
    totalRides: number;

    @Prop({ default: 5.0 })
    rating: number;

    @Prop({
        type: [{
            type: { type: String, enum: ['license', 'registration', 'insurance', 'background_check'], required: true },
            url: { type: String, required: true },
            status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
            expiryDate: Date,
            verifiedAt: Date,
        }]
    })
    documents: {
        type: string;
        url: string;
        status: string;
        expiryDate: Date;
        verifiedAt: Date;
    }[];
}

export const DriverSchema = SchemaFactory.createForClass(Driver);
DriverSchema.index({ location: '2dsphere' });
