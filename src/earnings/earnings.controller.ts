import {
    Controller,
    Get,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiQuery,
} from '@nestjs/swagger';
import { EarningsService } from './earnings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('Driver Earnings')
@ApiBearerAuth()
@Controller('drivers/earnings')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('driver')
export class EarningsController {
    constructor(private readonly earningsService: EarningsService) { }

    @Get()
    @ApiOperation({ summary: 'Get earnings summary' })
    @ApiQuery({ name: 'period', enum: ['daily', 'weekly', 'monthly'], required: false })
    @ApiQuery({ name: 'start_date', required: false, type: String })
    @ApiQuery({ name: 'end_date', required: false, type: String })
    @ApiResponse({ status: 200, description: 'Return earnings summary' })
    async getEarningsSummary(
        @Request() req,
        @Query('period') period: 'daily' | 'weekly' | 'monthly' = 'daily',
        @Query('start_date') startDate?: string,
        @Query('end_date') endDate?: string,
    ) {
        const start = startDate ? new Date(startDate) : undefined;
        const end = endDate ? new Date(endDate) : undefined;

        return this.earningsService.getEarningsSummary(
            req.user.userId,
            period,
            start,
            end,
        );
    }

    @Get('history')
    @ApiOperation({ summary: 'Get earnings history' })
    @ApiQuery({ name: 'start_date', required: false, type: String })
    @ApiQuery({ name: 'end_date', required: false, type: String })
    @ApiResponse({ status: 200, description: 'Return earnings history' })
    async getEarningsHistory(
        @Request() req,
        @Query('start_date') startDate?: string,
        @Query('end_date') endDate?: string,
    ) {
        const start = startDate ? new Date(startDate) : undefined;
        const end = endDate ? new Date(endDate) : undefined;

        return this.earningsService.findByDriver(req.user.userId, start, end);
    }
}
