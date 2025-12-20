import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Driver } from '../../drivers/schemas/driver.schema';
import { Ride } from '../../rides/schemas/ride.schema';

export type EarningDocument = Earning & Document;

@Schema({ timestamps: true })
export class Earning {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Driver', required: true })
    driver: Driver;

    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Ride' })
    ride: Ride;

    @Prop({ required: true })
    amount: number;

    @Prop({ default: 0 })
    commission: number;

    @Prop({ required: true })
    netAmount: number;

    @Prop({ required: true, enum: ['pending', 'processed', 'paid'], default: 'pending' })
    payoutStatus: string;

    @Prop()
    payoutDate?: Date;
}

export const EarningSchema = SchemaFactory.createForClass(Earning);
