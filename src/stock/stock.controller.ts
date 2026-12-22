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
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../auth/decorators/roles.decorator';
import { RecordScopeGuard } from '../auth/guards/record-scope.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JWT_AUTH } from '../common/swagger';
import {
  ApproveDto,
  ClearQuarantineDto,
  ConsumableDto,
  CountDto,
  CreatePurchaseOrderDto,
  JobExpenseDto,
  ReceiveGoodsDto,
  SettleCreditDto,
  SupplierDto,
} from './stock.dto';
import { StockService } from './stock.service';

type AdminRequest = { user: { userId: string } };

/**
 * Stores orders, receives and counts; finance approves orders, count
 * differences, supplier credits and job expenses.
 * shortcut: one stock room for the company; give stock a branch when the second
 * branch keeps its own shelf.
 */
@ApiTags('Stock and purchasing')
@ApiBearerAuth(JWT_AUTH)
@UseGuards(AuthGuard('jwt'), RolesGuard, RecordScopeGuard)
@Roles('ADMIN', 'STORES', 'FINANCE')
@UsePipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
@Controller('api/v1/admin/stock')
export class StockController {
  constructor(private readonly stock: StockService) {}

  @Get('levels')
  levels(@Query('q') q?: string) {
    return this.stock.levels(q);
  }

  @Get('entries')
  entries(@Query('sparePartId') sparePartId?: string) {
    return this.stock.listEntries(sparePartId);
  }

  @Get('suppliers')
  suppliers() {
    return this.stock.listSuppliers();
  }

  @Post('suppliers')
  createSupplier(@Body() body: SupplierDto) {
    return this.stock.createSupplier(body);
  }

  @Get('orders')
  orders(@Query('status') status?: string) {
    return this.stock.listOrders(status);
  }

  @Post('orders')
  createOrder(
    @Body() body: CreatePurchaseOrderDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.createOrder(body, req.user.userId);
  }

  @Put('orders/:id/approve')
  @Roles('ADMIN', 'FINANCE')
  approveOrder(@Param('id') id: string, @Request() req: AdminRequest) {
    return this.stock.approveOrder(id, req.user.userId);
  }

  @Put('orders/:id/cancel')
  cancelOrder(@Param('id') id: string) {
    return this.stock.cancelOrder(id);
  }

  @Put('orders/:id/close')
  closeOrder(@Param('id') id: string) {
    return this.stock.closeOrder(id);
  }

  @Post('orders/:id/receive')
  receive(
    @Param('id') id: string,
    @Body() body: ReceiveGoodsDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.receive(id, body, req.user.userId);
  }

  @Get('counts')
  counts() {
    return this.stock.listCounts();
  }

  @Post('counts')
  count(@Body() body: CountDto, @Request() req: AdminRequest) {
    return this.stock.count(body, req.user.userId);
  }

  @Put('counts/:id/decide')
  @Roles('ADMIN', 'FINANCE')
  decideCount(
    @Param('id') id: string,
    @Body() body: ApproveDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.decideCount(
      id,
      body.decision === 'APPROVE',
      req.user.userId,
    );
  }

  @Post('quarantine')
  clearQuarantine(
    @Body() body: ClearQuarantineDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.clearQuarantine(body, req.user.userId);
  }

  @Get('credits')
  credits(@Query('status') status?: string) {
    return this.stock.listCredits(status);
  }

  @Put('credits/:id/settle')
  @Roles('ADMIN', 'FINANCE')
  settleCredit(
    @Param('id') id: string,
    @Body() body: SettleCreditDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.settleCredit(id, body, req.user.userId);
  }

  @Post('consumables')
  consumable(@Body() body: ConsumableDto, @Request() req: AdminRequest) {
    return this.stock.useConsumable(body, req.user.userId);
  }

  @Get('expenses')
  @Roles('ADMIN', 'FINANCE')
  expenses(
    @Query('bookingId') bookingId?: string,
    @Query('status') status?: string,
  ) {
    return this.stock.listExpenses({ bookingId, status });
  }

  @Post('expenses')
  @Roles('ADMIN', 'FINANCE', 'DISPATCH', 'SUPPORT')
  addExpense(@Body() body: JobExpenseDto, @Request() req: AdminRequest) {
    return this.stock.addExpense(body, req.user.userId);
  }

  @Put('expenses/:id/decide')
  @Roles('ADMIN', 'FINANCE')
  decideExpense(
    @Param('id') id: string,
    @Body() body: ApproveDto,
    @Request() req: AdminRequest,
  ) {
    return this.stock.decideExpense(
      id,
      body.decision === 'APPROVE',
      req.user.userId,
    );
  }
}
