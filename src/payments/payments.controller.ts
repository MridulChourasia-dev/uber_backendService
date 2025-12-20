import {
    Controller,
    Get,
    Post,
    Delete,
    Patch,
    Body,
    Param,
    UseGuards,
    Request,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
} from '@nestjs/swagger';
import { PaymentsService } from '../payments/payments.service';
import { CreatePaymentMethodDto } from './dto/create-payment-method.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Payment Methods')
@ApiBearerAuth()
@Controller('users/payment-methods')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    @Post()
    @ApiOperation({ summary: 'Add a payment method' })
    @ApiResponse({ status: 201, description: 'Payment method created successfully' })
    async create(@Request() req, @Body() createPaymentMethodDto: CreatePaymentMethodDto) {
        return this.paymentsService.create(req.user.userId, createPaymentMethodDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all payment methods' })
    @ApiResponse({ status: 200, description: 'Return all payment methods' })
    async findAll(@Request() req) {
        return this.paymentsService.findAllByUser(req.user.userId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a payment method by ID' })
    @ApiResponse({ status: 200, description: 'Return the payment method' })
    @ApiResponse({ status: 404, description: 'Payment method not found' })
    async findOne(@Param('id') id: string, @Request() req) {
        return this.paymentsService.findOne(id, req.user.userId);
    }

    @Patch(':id/set-default')
    @ApiOperation({ summary: 'Set a payment method as default' })
    @ApiResponse({ status: 200, description: 'Payment method set as default' })
    @ApiResponse({ status: 404, description: 'Payment method not found' })
    async setDefault(@Param('id') id: string, @Request() req) {
        return this.paymentsService.setDefault(id, req.user.userId);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a payment method' })
    @ApiResponse({ status: 200, description: 'Payment method deleted successfully' })
    @ApiResponse({ status: 404, description: 'Payment method not found' })
    async remove(@Param('id') id: string, @Request() req) {
        await this.paymentsService.remove(id, req.user.userId);
        return { message: 'Payment method deleted successfully' };
    }
}
