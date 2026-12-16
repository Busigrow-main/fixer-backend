import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { Booking, BookingSchema } from '../bookings/schemas/booking.schema';
import { CasePromiseController } from './case-promise.controller';
import { CasePromiseService } from './case-promise.service';
import {
  CasePromise,
  CasePromiseSchema,
} from './schemas/case-promise.schema';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: CasePromise.name, schema: CasePromiseSchema },
      { name: Booking.name, schema: BookingSchema },
    ]),
  ],
  controllers: [CasePromiseController],
  providers: [CasePromiseService],
  exports: [CasePromiseService],
})
export class CasePromiseModule {}
