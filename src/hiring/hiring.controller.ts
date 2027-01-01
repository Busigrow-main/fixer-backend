import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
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

type Req = { user: { userId: string } };

/** The browser's own draft token. Unguessable, so it alone may open a draft. */
const DRAFT_ID = /^[A-Za-z0-9-]{16,64}$/;
const draftOf = (raw: string | undefined): string => {
  if (!raw || !DRAFT_ID.test(raw))
    throw new BadRequestException('A valid application draft id is required');
  return raw;
};
const HEADER = 'X-Application-Draft';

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
  @ApiOperation({ summary: 'The draft behind this token, to continue it' })
  mine(@Headers(HEADER) draft: string) {
    return this.hiring.mine(draftOf(draft));
  }

  @Put('application/steps/:step')
  @ApiOperation({ summary: 'Save one step, finished or not' })
  save(
    @Headers(HEADER) draft: string,
    @Param('step') step: string,
    @Body() body: unknown,
  ) {
    if (!isStep(step)) throw new NotFoundException('Unknown step');
    return this.hiring.saveStep(draftOf(draft), step, body);
  }

  @Post('application/submit')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Send the saved draft. Body carries only a honeypot.',
  })
  submit(@Headers(HEADER) draft: string, @Body() body: { hp?: string }) {
    return this.hiring.submit(draftOf(draft), body?.hp);
  }

  @Delete('application')
  @ApiOperation({ summary: 'Delete the unsent answers behind this token' })
  discard(@Headers(HEADER) draft: string) {
    return this.hiring.discard(draftOf(draft));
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
