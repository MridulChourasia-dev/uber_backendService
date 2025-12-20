import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ required: true, unique: true })
    phone: string;

    @Prop({ required: true })
    fullName: string;

    @Prop({ required: true, enum: ['rider', 'driver'] })
    role: string;

    @Prop()
    profileImageUrl?: string;

    @Prop({ default: 5.0 })
    rating: number;

    @Prop({ default: 0 })
    totalRides: number;

    @Prop({ default: true })
    isActive: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({ email: 1 });
UserSchema.index({ phone: 1 });
