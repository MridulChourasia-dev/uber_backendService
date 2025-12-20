import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RidesService } from './rides.service';
import { RidesController } from './rides.controller';
import { Ride, RideSchema } from './schemas/ride.schema';
import { RidesGateway } from './rides.gateway';
import { DriversModule } from '../drivers/drivers.module';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Ride.name, schema: RideSchema }]),
        DriversModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('jwt.secret'),
                signOptions: {
                    expiresIn: (configService.get<string>('jwt.expiresIn') || '7d') as any,
                },
            }),
            inject: [ConfigService],
        }),
    ],
    controllers: [RidesController],
    providers: [RidesService, RidesGateway],
})
export class RidesModule { }
