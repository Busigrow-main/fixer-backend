import {
  Body,
  CanActivate,
  Controller,
  Delete,
  ExecutionContext,
  ForbiddenException,
  Get,
  HttpCode,
  Injectable,
  NotFoundException,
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
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  ChecksDto,
  ListApplicationsDto,
  MoveDto,
  NoteDto,
  RejectDto,
  SettingsDto,
} from './hiring.dto';
import { isStep } from './hiring.form';
import { HiringAdminService } from './hiring-admin.service';
import { HiringService } from './hiring.service';

type Req = { user: { userId: string; google?: boolean } };

/**
 * Anyone can open an account by typing its phone number, so only a login that
 * Google proved may read or write an application.
 */
@Injectable()
export class GoogleLoginGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    if (context.switchToHttp().getRequest<Req>().user.google) return true;
    throw new ForbiddenException({
      message: 'Sign in with Google to apply',
      code: 'GOOGLE_LOGIN_REQUIRED',
    });
  }
}

@ApiTags('Technician hiring')
@Controller('api/v1/hiring')
export class HiringController {
  constructor(private readonly hiring: HiringService) {}

  @Get('form')
  @ApiOperation({ summary: 'Questions and choices of the application form' })
  form() {
    return this.hiring.form();
  }

  @Get('application')
  @ApiBearerAuth(JWT_AUTH)
  @UseGuards(AuthGuard('jwt'), GoogleLoginGuard)
  @ApiOperation({ summary: 'My saved application, to continue it' })
  mine(@Request() req: Req) {
    return this.hiring.mine(req.user.userId);
  }

  @Put('application/steps/:step')
  @ApiBearerAuth(JWT_AUTH)
  @UseGuards(AuthGuard('jwt'), GoogleLoginGuard)
  @ApiOperation({ summary: 'Save one step, finished or not' })
  save(
    @Request() req: Req,
    @Param('step') step: string,
    @Body() body: unknown,
  ) {
    if (!isStep(step)) throw new NotFoundException('Unknown step');
    return this.hiring.saveStep(req.user.userId, step, body);
  }

  @Post('application/submit')
  @HttpCode(200)
  @ApiBearerAuth(JWT_AUTH)
  @UseGuards(AuthGuard('jwt'), GoogleLoginGuard)
  @ApiOperation({ summary: 'Send the saved application. Takes no answers.' })
  submit(@Request() req: Req) {
    return this.hiring.submit(req.user.userId);
  }

  @Delete('application')
  @ApiBearerAuth(JWT_AUTH)
  @UseGuards(AuthGuard('jwt'), GoogleLoginGuard)
  @ApiOperation({ summary: 'Delete my unsent answers' })
  discard(@Request() req: Req) {
    return this.hiring.discard(req.user.userId);
  }
}

@ApiTags('Admin technician hiring')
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
@Controller('api/v1/admin/hiring')
export class HiringAdminController {
  constructor(private readonly admin: HiringAdminService) {}

  @Get()
  list(@Query() query: ListApplicationsDto) {
    return this.admin.list(query);
  }

  @Put('settings')
  settings(@Body() body: SettingsDto) {
    return this.admin.saveSettings(body);
  }

  @Get(':id')
  detail(@Param('id') id: string) {
    return this.admin.detail(id);
  }

  @Post(':id/move')
  move(@Param('id') id: string, @Body() body: MoveDto, @Request() req: Req) {
    return this.admin.move(id, body, req.user.userId);
  }

  @Put(':id/checks')
  checks(
    @Param('id') id: string,
    @Body() body: ChecksDto,
    @Request() req: Req,
  ) {
    return this.admin.checks(id, body, req.user.userId);
  }

  @Post(':id/notes')
  note(@Param('id') id: string, @Body() body: NoteDto, @Request() req: Req) {
    return this.admin.note(id, body.text, req.user.userId);
  }

  @Post(':id/reject')
  reject(
    @Param('id') id: string,
    @Body() body: RejectDto,
    @Request() req: Req,
  ) {
    return this.admin.reject(id, body.reason, req.user.userId);
  }

  @Post(':id/reopen')
  reopen(@Param('id') id: string, @Request() req: Req) {
    return this.admin.reopen(id, req.user.userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.admin.remove(id);
  }
}
