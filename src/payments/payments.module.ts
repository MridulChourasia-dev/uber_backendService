import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentsController } from '../payments/payments.controller';
import { PaymentsService } from '../payments/payments.service';
import { PaymentMethod, PaymentMethodSchema } from './schemas/payment-method.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: PaymentMethod.name, schema: PaymentMethodSchema },
        ]),
    ],
    controllers: [PaymentsController],
    providers: [PaymentsService],
    exports: [PaymentsService],
})
export class PaymentsModule { }
