import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Req,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { VisitsService } from './visits.service';
import { AuthGuard } from '@nestjs/passport';
import { UseGuards } from '@nestjs/common';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { STAFF_ROLES } from '../auth/staff-roles';
import { Roles } from '../auth/decorators/roles.decorator';

const VISIT_STATUSES = ['SCHEDULED', 'IN_PROGRESS', 'COMPLETED'];

@ApiTags('Admin visits')
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN')
@Controller('api/v1/admin/visits')
export class VisitsController {
  constructor(private readonly visitsService: VisitsService) {}

  @Roles('ADMIN', 'DISPATCH')
  @Post()
  @ApiOperation({ summary: 'Create a visit' })
  create(@Body() createData: any) {
    return this.visitsService.create(createData);
  }

  @Roles('ADMIN', ...STAFF_ROLES)
  @Get('booking/:bookingId')
  findByBooking(@Param('bookingId') bookingId: string) {
    return this.visitsService.findByBooking(bookingId);
  }

  @Roles('ADMIN', 'DISPATCH')
  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status?: string }) {
    // Only the status: this must not move a visit to another job or technician.
    if (!VISIT_STATUSES.includes(String(body?.status))) {
      throw new BadRequestException(
        `status must be one of ${VISIT_STATUSES.join(', ')}`,
      );
    }
    return this.visitsService.updateStatus(id, { status: body.status });
  }

  @Post(':id/parts')
  addSparePart(
    @Param('id') id: string,
    @Body() partData: any,
    @Req() req: any,
  ) {
    return this.visitsService.addSparePartToVisit(id, partData, {
      actorRole: 'ADMIN',
      actorId: req.user?.userId || req.user?.sub,
    });
  }
}
