import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type SavedPlaceDocument = SavedPlace & Document;

@Schema({ timestamps: true })
export class SavedPlace {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    user: User;

    @Prop({ required: true })
    name: string; // e.g., "Home", "Work"

    @Prop({ required: true })
    address: string;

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
}

export const SavedPlaceSchema = SchemaFactory.createForClass(SavedPlace);
