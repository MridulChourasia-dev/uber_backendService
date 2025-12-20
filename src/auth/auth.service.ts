import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async signup(createUserDto: CreateUserDto) {
        // Check if user already exists
        const existingUser = await this.usersService.findByEmail(createUserDto.email);
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }

        const existingPhone = await this.usersService.findByPhone(createUserDto.phone);
        if (existingPhone) {
            throw new ConflictException('Phone number already exists');
        }

        // Create user
        const user = await this.usersService.create(createUserDto);

        // Generate JWT token
        const payload = {
            sub: user._id.toString(),
            email: user.email,
            role: user.role
        };
        const access_token = this.jwtService.sign(payload);

        return {
            success: true,
            access_token,
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName,
                phone: user.phone,
                role: user.role,
                rating: user.rating,
            },
        };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // Find user by email
        const user = await this.usersService.findByEmail(email);
        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Validate password
        const isPasswordValid = await this.usersService.validatePassword(
            password,
            user.password,
        );
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        // Generate JWT token
        const payload = {
            sub: user._id.toString(),
            email: user.email,
            role: user.role
        };
        const access_token = this.jwtService.sign(payload);

        return {
            success: true,
            access_token,
            user: {
                id: user._id,
                email: user.email,
                fullName: user.fullName,
                phone: user.phone,
                role: user.role,
                rating: user.rating,
            },
        };
    }

    async validateUser(userId: string) {
        return this.usersService.findById(userId);
    }
}
