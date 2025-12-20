import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type EarningDocument = Earning & Document;

@Schema({ timestamps: true })
export class Earning {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    driverId: Types.ObjectId;

    @Prop({ type: Types.ObjectId, ref: 'Ride', required: false })
    rideId?: Types.ObjectId;

    @Prop({ required: true, type: Number })
    amount: number;

    @Prop({ default: 0, type: Number })
    commission: number;

    @Prop({ required: true, type: Number })
    netAmount: number;

    @Prop({
        type: String,
        enum: ['pending', 'processed', 'paid'],
        default: 'pending',
    })
    payoutStatus: string;

    @Prop({ type: Date })
    payoutDate?: Date;

    @Prop({ type: Date, default: Date.now })
    createdAt: Date;
}

export const EarningSchema = SchemaFactory.createForClass(Earning);

// Indexes
EarningSchema.index({ driverId: 1, createdAt: -1 });
EarningSchema.index({ payoutStatus: 1 });
