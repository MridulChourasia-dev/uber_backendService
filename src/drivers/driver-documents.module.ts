import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DriverDocument, Driver } from './schemas/driver.schema';
import { DriverDocumentController } from '../drivers/driver-documents.controller'; // Assuming separate controller
import { DriverDocumentsService } from '../drivers/driver-documents.service';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Driver.name, schema: {} as any }]), // Placeholder until service needs it
    ],
    controllers: [DriverDocumentController],
    providers: [DriverDocumentsService],
})
export class DriverDocumentsModule { }
