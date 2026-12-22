import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/decorators/roles.decorator';
import { OWNER_ROLES, STAFF_ROLES } from '../auth/staff-roles';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BranchScopeGuard } from '../auth/guards/branch-scope.guard';
import type { BranchScopedRequest } from '../auth/guards/branch-scope.guard';
import { CasePromiseService } from './case-promise.service';
import {
  CreateCasePromiseDto,
  UpdateCasePromiseDto,
  CasePromiseQueryDto,
  LogContactDto,
} from './dtos/case-promise.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JWT_AUTH } from '../common/swagger';

@ApiTags('CasePromise')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, BranchScopeGuard)
@UsePipes(
  new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }),
)
@Controller('api/v1/case-promises')
export class CasePromiseController {
  constructor(private readonly casePromiseService: CasePromiseService) {}

  @Post()
  @ApiOperation({ summary: 'Create a case promise (SUPPORT role)' })
  @Roles('SUPPORT', 'ADMIN')
  create(
    @Request() req: BranchScopedRequest,
    @Body() dto: CreateCasePromiseDto,
  ) {
    return this.casePromiseService.create(
      dto.bookingId,
      req.user.userId,
      dto,
      req.branchScope?.branchIds,
    );
  }

  @Get()
  @ApiOperation({ summary: 'List case promises with filters' })
  @Roles('ADMIN', ...STAFF_ROLES)
  list(
    @Request() req: BranchScopedRequest,
    @Query() query: CasePromiseQueryDto,
  ) {
    return this.casePromiseService.list(query, req.branchScope?.branchIds);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a case promise by ID' })
  @Roles('ADMIN', ...STAFF_ROLES)
  getById(@Request() req: BranchScopedRequest, @Param('id') id: string) {
    return this.casePromiseService.getById(id, req.branchScope?.branchIds);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a case promise status/resolution' })
  @Roles('ADMIN', ...OWNER_ROLES)
  update(
    @Param('id') id: string,
    @Request() req: BranchScopedRequest,
    @Body() dto: UpdateCasePromiseDto,
  ) {
    return this.casePromiseService.update(
      id,
      req.user.userId,
      dto,
      req.branchScope?.branchIds,
    );
  }

  @Post(':id/contacts')
  @ApiOperation({ summary: 'Log an attempt to reach the customer' })
  @Roles('ADMIN', ...OWNER_ROLES)
  logContact(
    @Param('id') id: string,
    @Request() req: BranchScopedRequest,
    @Body() dto: LogContactDto,
  ) {
    return this.casePromiseService.logContact(
      id,
      req.user.userId,
      dto,
      req.branchScope?.branchIds,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a case promise' })
  @Roles('SUPPORT', 'ADMIN')
  delete(@Request() req: BranchScopedRequest, @Param('id') id: string) {
    return this.casePromiseService.delete(id, req.branchScope?.branchIds);
  }
}
