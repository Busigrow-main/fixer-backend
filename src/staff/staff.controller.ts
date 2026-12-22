import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { STAFF_ROLES } from '../auth/staff-roles';
import { JWT_AUTH } from '../common/swagger';
import {
  CreateBranchDto,
  CreateStaffDto,
  SetPasswordDto,
  StaffAccessDto,
} from './staff.dto';
import { StaffService } from './staff.service';

@ApiTags('Staff access')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
@Controller('api/v1/admin/staff')
export class StaffController {
  constructor(private readonly staff: StaffService) {}

  @Get()
  list() {
    return this.staff.list();
  }

  @Get('branches')
  @Roles('ADMIN', ...STAFF_ROLES)
  branches() {
    return this.staff.listBranches();
  }

  @Post('branches')
  createBranch(@Body() body: CreateBranchDto) {
    return this.staff.createBranch(body);
  }

  @Get('technicians')
  @Roles('ADMIN', ...STAFF_ROLES)
  technicians() {
    return this.staff.technicians();
  }

  @Post()
  create(@Body() body: CreateStaffDto) {
    return this.staff.create(body);
  }

  @Put(':id/access')
  access(@Param('id') id: string, @Body() body: StaffAccessDto) {
    return this.staff.setAccess(id, body);
  }

  @Put(':id/password')
  password(@Param('id') id: string, @Body() body: SetPasswordDto) {
    return this.staff.setPassword(id, body.password);
  }
}
