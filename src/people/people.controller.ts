import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Request,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  AdminPunchDto,
  CorrectTimesheetDto,
  PublishShiftDto,
  RejectPunchDto,
} from './people.dto';
import { PeopleService } from './people.service';

@ApiTags('People')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'SUPERVISOR')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
@Controller('api/v1/admin/people')
export class PeopleController {
  constructor(private readonly peopleService: PeopleService) {}

  @Get('shadow-status')
  shadowStatus() {
    return this.peopleService.shadowStatus();
  }

  /** S17: timesheets vs earnings for one IST day. Read-only. */
  @Roles('ADMIN', 'BRANCH_OWNER', 'SUPERVISOR', 'FINANCE')
  @Get('pay-run-shadow')
  @ApiQuery({ name: 'date', required: false, description: 'IST YYYY-MM-DD' })
  shadowPayRun(@Query('date') date?: string) {
    return this.peopleService.shadowPayRun(date);
  }

  @Roles('ADMIN', 'BRANCH_OWNER', 'SUPERVISOR', 'DISPATCH')
  @Get('attendance')
  @ApiQuery({ name: 'date', required: false, description: 'IST YYYY-MM-DD' })
  attendance(@Query('date') date?: string) {
    return this.peopleService.attendance(date);
  }

  /** Staff have no app, so the admin records their punches. */
  @Post('clock-events')
  punch(
    @Body() body: AdminPunchDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.peopleService.recordEvent({
      ...body,
      eventId: `ADMIN:${body.eventId}`,
      reason: body.reason.trim(),
      capturedAt: new Date(body.capturedAt),
      source: 'ADMIN_FALLBACK',
      recordedBy: req.user.userId,
    });
  }

  @Put('clock-events/:id/reject')
  rejectPunch(
    @Param('id') id: string,
    @Body() body: RejectPunchDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.peopleService.rejectPunch(
      id,
      body.reason.trim(),
      req.user.userId,
    );
  }

  @Roles('ADMIN', 'BRANCH_OWNER', 'SUPERVISOR', 'DISPATCH')
  @Get('shifts')
  shifts(@Query('from') from: string, @Query('to') to: string) {
    return this.peopleService.shifts(from, to);
  }

  @Put('shifts')
  publishShift(
    @Body() body: PublishShiftDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.peopleService.publishShift(body, req.user.userId);
  }

  @Put('timesheets/:id/correct')
  correct(
    @Param('id') id: string,
    @Body() body: CorrectTimesheetDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.peopleService.correctTimesheet(
      id,
      body.deltaMinutes,
      body.reason.trim(),
      req.user.userId,
    );
  }

  @Put('timesheets/:id/approve')
  approve(@Param('id') id: string) {
    return this.peopleService.approveTimesheet(id);
  }

  @Put('timesheets/:id/lock')
  lock(@Param('id') id: string) {
    return this.peopleService.lockTimesheet(id);
  }
}
