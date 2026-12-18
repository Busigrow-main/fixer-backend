import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiQuery, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JWT_AUTH } from '../common/swagger';
import { PeopleService } from './people.service';

@ApiTags('People (shadow)')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
@Controller('api/v1/admin/people')
export class PeopleController {
  constructor(private readonly peopleService: PeopleService) {}

  @Get('shadow-status')
  shadowStatus() {
    return this.peopleService.shadowStatus();
  }

  /** S17: timesheets vs earnings for one IST day. Read-only. */
  @Get('pay-run-shadow')
  @ApiQuery({ name: 'date', required: false, description: 'IST YYYY-MM-DD' })
  shadowPayRun(@Query('date') date?: string) {
    return this.peopleService.shadowPayRun(date);
  }
}
