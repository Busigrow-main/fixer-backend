import { StockModule } from './stock/stock.module';
import { StaffModule } from './staff/staff.module';
import { PayModule } from './pay/pay.module';
import { HiringModule } from './hiring/hiring.module';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/services.module';
import { SparePartsModule } from './spare-parts/spare-parts.module';
import { AppliancesModule } from './appliances/appliances.module';
import { BookingsModule } from './bookings/bookings.module';
import { PartOrdersModule } from './part-orders/part-orders.module';
import { AdminModule } from './admin/admin.module';
import { TechniciansModule } from './technicians/technicians.module';
import { VisitsModule } from './visits/visits.module';
import { WarrantiesModule } from './warranties/warranties.module';
import { TechnicianPlatformModule } from './technician-platform/technician-platform.module';
import { TechnicianEngineModule } from './technician-engine/technician-engine.module';
import { CustomerAppliancesModule } from './customer-appliances/customer-appliances.module';
import { OffersModule } from './offers/offers.module';
import { ServiceablePincodesModule } from './serviceable-pincodes/serviceable-pincodes.module';
import { LeadsModule } from './leads/leads.module';
import { ShopPartHelpModule } from './shop-part-help/shop-part-help.module';
import { ShopModule } from './shop/shop.module';
import { GstModule } from './gst/gst.module';
import { FeedbackModule } from './feedback/feedback.module';
import { OpsModule } from './ops/ops.module';
import { ErpModule } from './erp/erp.module';
import { CasePromiseModule } from './case-promise/case-promise.module';
import { PeopleModule } from './people/people.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://localhost:27017/fixxer',
    ),
    UsersModule,
    AuthModule,
    ServicesModule,
    SparePartsModule,
    AppliancesModule,
    TechnicianEngineModule,
    BookingsModule,
    PartOrdersModule,
    AdminModule,
    TechniciansModule,
    VisitsModule,
    WarrantiesModule,
    TechnicianPlatformModule,
    CustomerAppliancesModule,
    OffersModule,
    ServiceablePincodesModule,
    LeadsModule,
    ShopPartHelpModule,
    ShopModule,
    GstModule,
    FeedbackModule,
    OpsModule,
    ErpModule,
    CasePromiseModule,
    PeopleModule,
    PayModule,
    StaffModule,
    StockModule,
    HiringModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
