import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PaymentMethod, PaymentMethodDocument } from './schemas/payment-method.schema';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';

@Injectable()
export class PaymentsService {
    constructor(
        @InjectModel(PaymentMethod.name)
        private paymentMethodModel: Model<PaymentMethodDocument>,
    ) { }

    async create(
        userId: string,
        createPaymentMethodDto: CreatePaymentMethodDto,
    ): Promise<PaymentMethodDocument> {
        // If this is set as default, unset all other default payment methods
        if (createPaymentMethodDto.isDefault) {
            await this.paymentMethodModel.updateMany(
                { userId },
                { $set: { isDefault: false } },
            );
        }

        const paymentMethod = new this.paymentMethodModel({
            ...createPaymentMethodDto,
            userId,
        });

        return paymentMethod.save();
    }

    async findAllByUser(userId: string): Promise<PaymentMethodDocument[]> {
        return this.paymentMethodModel.find({ userId }).exec();
    }

    async findOne(id: string, userId: string): Promise<PaymentMethodDocument> {
        const paymentMethod = await this.paymentMethodModel
            .findOne({ _id: id, userId })
            .exec();

        if (!paymentMethod) {
            throw new NotFoundException('Payment method not found');
        }

        return paymentMethod;
    }

    async setDefault(id: string, userId: string): Promise<PaymentMethodDocument> {
        // Unset all default payment methods for this user
        await this.paymentMethodModel.updateMany(
            { userId },
            { $set: { isDefault: false } },
        );

        // Set the specified payment method as default
        const paymentMethod = await this.paymentMethodModel
            .findOneAndUpdate(
                { _id: id, userId },
                { $set: { isDefault: true } },
                { new: true },
            )
            .exec();

        if (!paymentMethod) {
            throw new NotFoundException('Payment method not found');
        }

        return paymentMethod;
    }

    async remove(id: string, userId: string): Promise<void> {
        const result = await this.paymentMethodModel
            .deleteOne({ _id: id, userId })
            .exec();

        if (result.deletedCount === 0) {
            throw new NotFoundException('Payment method not found');
        }
    }

    async getDefaultPaymentMethod(
        userId: string,
    ): Promise<PaymentMethodDocument | null> {
        return this.paymentMethodModel.findOne({ userId, isDefault: true }).exec();
    }
}
