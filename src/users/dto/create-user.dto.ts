import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsEnum, IsPhoneNumber } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'user@example.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'SecurePass123!' })
    @IsString()
    @MinLength(8)
    password: string;

    @ApiProperty({
        example: '+15551234567',
        description: 'E.164 format preferred; any region accepted',
    })
    @IsPhoneNumber('ZZ')
    phone: string;

    @ApiProperty({ example: 'John Doe' })
    @IsString()
    fullName: string;

    @ApiProperty({ example: 'rider', enum: ['rider', 'driver'] })
    @IsEnum(['rider', 'driver'])
    role: string;
}