import { Body, Controller, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { RidesService } from './rides.service';
import { CreateRideDto, UpdateRideStatusDto } from './dto/ride.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('rides')
@Controller('rides')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RidesController {
    constructor(private readonly ridesService: RidesService) { }

    @Post()
    create(@Req() req, @Body() createRideDto: CreateRideDto) {
        return this.ridesService.createRideRequest(req.user.userId, createRideDto);
    }

    @Get('history')
    history(@Req() req, @Query() query: any) {
        return this.ridesService.getRideHistory(req.user.userId, query);
    }

    @Put(':id/accept')
    accept(@Param('id') id: string, @Req() req) {
        return this.ridesService.acceptRide(id, req.user.userId);
    }

    @Put(':id/status')
    updateStatus(@Param('id') id: string, @Body() statusDto: UpdateRideStatusDto) {
        // casting string to enum needs validation, simplified here
        return this.ridesService.updateStatus(id, statusDto.status as any);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.ridesService.findById(id);
    }

    @Post(':id/rate')
    rate(@Param('id') id: string, @Body() rateDto: any) {
        return this.ridesService.rateRide(id, rateDto);
    }
}
