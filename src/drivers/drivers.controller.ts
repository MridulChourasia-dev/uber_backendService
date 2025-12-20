import { Body, Controller, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common';
import { DriversService } from './drivers.service';
import { CreateDriverDto, UpdateDriverLocationDto } from './dto/driver.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('drivers')
@Controller('drivers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DriversController {
    constructor(private readonly driversService: DriversService) { }

    @Post()
    create(@Req() req, @Body() createDriverDto: CreateDriverDto) {
        return this.driversService.create(req.user.userId, createDriverDto);
    }

    @Get('profile')
    getProfile(@Req() req) {
        return this.driversService.findByUserId(req.user.userId);
    }

    @Put('location')
    updateLocation(@Req() req, @Body() locationDto: UpdateDriverLocationDto) {
        return this.driversService.updateLocation(req.user.userId, locationDto);
    }

    @Put('status')
    updateStatus(@Req() req, @Body('isOnline') isOnline: boolean) {
        return this.driversService.toggleStatus(req.user.userId, isOnline);
    }

    @Get('nearby')
    findNearby(
        @Query('lat') lat: number,
        @Query('lng') lng: number,
    ) {
        return this.driversService.findNearby(Number(lat), Number(lng));
    }
}
