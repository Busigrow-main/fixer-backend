import { PayModule } from '../pay/pay.module';
import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';
import { Booking, BookingSchema } from './schemas/booking.schema';
import { Service, ServiceSchema } from '../services/schemas/service.schema';
import {
  Technician,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import {
  CasePromise,
  CasePromiseSchema,
} from '../case-promise/schemas/case-promise.schema';
import { PeopleModule } from '../people/people.module';
import { WarrantiesModule } from '../warranties/warranties.module';
import { DispatchModule } from '../technician-platform/dispatch/dispatch.module';
import { VisitsModule } from '../visits/visits.module';
import { CustomerAppliancesModule } from '../customer-appliances/customer-appliances.module';
import { ServiceablePincodesModule } from '../serviceable-pincodes/serviceable-pincodes.module';
import { AuthModule } from '../auth/auth.module';
import { TechnicianEngineModule } from '../technician-engine/technician-engine.module';
import { GstModule } from '../gst/gst.module';
import { BillEmailService } from './bill-email.service';
import { EmailPreviewController } from './email-preview.controller';
import { BookingSlotShiftScheduler } from './booking-slot-shift.scheduler';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Booking.name, schema: BookingSchema },
      { name: Service.name, schema: ServiceSchema },
      { name: Technician.name, schema: TechnicianSchema },
      { name: User.name, schema: UserSchema },
      { name: CasePromise.name, schema: CasePromiseSchema },
    ]),
    PeopleModule,
    PayModule,
    WarrantiesModule,
    DispatchModule,
    forwardRef(() => VisitsModule),
    CustomerAppliancesModule,
    ServiceablePincodesModule,
    AuthModule,
    TechnicianEngineModule,
    GstModule,
  ],
  controllers: [BookingsController, EmailPreviewController],
  providers: [BookingsService, BillEmailService, BookingSlotShiftScheduler],
  exports: [BookingsService],
})
export class BookingsModule {}
