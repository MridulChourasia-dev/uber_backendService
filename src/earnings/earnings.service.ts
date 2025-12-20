import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Earning, EarningDocument } from './schemas/earning.schema';
import { CreateEarningDto } from './dto/create-earning.dto';

@Injectable()
export class EarningsService {
    constructor(
        @InjectModel(Earning.name)
        private earningModel: Model<EarningDocument>,
    ) { }

    async create(createEarningDto: CreateEarningDto): Promise<EarningDocument> {
        const earning = new this.earningModel(createEarningDto);
        return earning.save();
    }

    async findByDriver(
        driverId: string,
        startDate?: Date,
        endDate?: Date,
    ): Promise<EarningDocument[]> {
        const query: any = { driverId };

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = startDate;
            if (endDate) query.createdAt.$lte = endDate;
        }

        return this.earningModel.find(query).sort({ createdAt: -1 }).exec();
    }

    async getEarningsSummary(
        driverId: string,
        period: 'daily' | 'weekly' | 'monthly',
        startDate?: Date,
        endDate?: Date,
    ) {
        const query: any = { driverId };

        if (startDate || endDate) {
            query.createdAt = {};
            if (startDate) query.createdAt.$gte = startDate;
            if (endDate) query.createdAt.$lte = endDate;
        }

        const earnings = await this.earningModel.find(query).exec();

        const totalEarnings = earnings.reduce((sum, e) => sum + e.amount, 0);
        const totalCommission = earnings.reduce((sum, e) => sum + e.commission, 0);
        const netAmount = earnings.reduce((sum, e) => sum + e.netAmount, 0);
        const totalRides = earnings.length;

        // Group by date for daily breakdown
        const dailyBreakdown = this.groupEarningsByDate(earnings);

        return {
            totalEarnings: parseFloat(totalEarnings.toFixed(2)),
            totalCommission: parseFloat(totalCommission.toFixed(2)),
            netAmount: parseFloat(netAmount.toFixed(2)),
            totalRides,
            avgPerRide: totalRides > 0 ? parseFloat((totalEarnings / totalRides).toFixed(2)) : 0,
            dailyBreakdown,
        };
    }

    private groupEarningsByDate(earnings: EarningDocument[]) {
        const grouped = earnings.reduce((acc, earning) => {
            const date = earning.createdAt.toISOString().split('T')[0];

            if (!acc[date]) {
                acc[date] = {
                    date,
                    earnings: 0,
                    rides: 0,
                };
            }

            acc[date].earnings += earning.amount;
            acc[date].rides += 1;

            return acc;
        }, {} as Record<string, any>);

        return Object.values(grouped).map((day: any) => ({
            ...day,
            earnings: parseFloat(day.earnings.toFixed(2)),
        }));
    }

    async updatePayoutStatus(
        earningId: string,
        status: 'pending' | 'processed' | 'paid',
        payoutDate?: Date,
    ): Promise<EarningDocument | null> {
        const update: any = { payoutStatus: status };
        if (payoutDate) update.payoutDate = payoutDate;

        return this.earningModel
            .findByIdAndUpdate(earningId, update, { new: true })
            .exec();
    }
}
