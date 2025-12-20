import { Controller, Post, Get, Body, Param, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('drivers/documents')
export class DriverDocumentController {
    @Post('upload')
    @UseInterceptors(FileInterceptor('file'))
    uploadDocument(@UploadedFile() file: Express.Multer.File, @Body() body) {
        return { message: 'Document uploaded (stub)' };
    }
}
