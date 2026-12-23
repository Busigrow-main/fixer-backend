import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import {
  Technician,
  TechnicianSchema,
} from '../technicians/schemas/technician.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import {
  HiringSettings,
  HiringSettingsSchema,
  TechnicianApplication,
  TechnicianApplicationSchema,
} from './application.schema';
import { HiringAdminController, HiringController } from './hiring.controller';
import { HiringAdminService } from './hiring-admin.service';
import { HiringService } from './hiring.service';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: TechnicianApplication.name, schema: TechnicianApplicationSchema },
      { name: HiringSettings.name, schema: HiringSettingsSchema },
      { name: Technician.name, schema: TechnicianSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  controllers: [HiringController, HiringAdminController],
  providers: [HiringService, HiringAdminService],
})
export class HiringModule {}
