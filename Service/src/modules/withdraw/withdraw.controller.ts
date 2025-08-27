import { AccountService } from '../account/account.service';
import { Body, Controller, Delete, forwardRef, Get, Inject, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { WithdrawService } from './withdraw.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { AuditWithdrawDto, PaylDTO, WithdrawChangeDTO, WithdrawDTO, WithdrawPageQueryDTO } from './withdraw.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard, AdminTokenDetail } from '@app/guards/admin-only.guard'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { query } from 'express'
import { LnurlService } from '../lnurl/lnurl.service';
import { parsePaymentRequest } from 'invoices';
import { AdminService } from '../auth/admin.service';

@ApiTags('提现管理')
@Controller('withdraw')
export class WithDrawController {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly withdrawService: WithdrawService,
    private readonly userService: UserService,
    private readonly adminService: AdminService
  ) { }

  @Get()
  // @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '提现列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Withdraws')
  getWithdrawLogs(
    @Query(PermissionPipe, ExposePipe) query: WithdrawPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.withdrawService.page(query)
  }

  //创建提现
  @Post()
  @ApiOperation({
    description: '',
    summary: '发起提现'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('Create Withdraw')
  async createWithdraw(
    @Body(PermissionPipe, ExposePipe) payload: WithdrawDTO,
    @ReqUser() user: UserTokenDetail
  ) {
    const exuser = await this.userService.getByOpenid(user.openid)
    if (exuser == null) {
      throw new Error('user not found')
    }
    //构建WithdrawChangeDTO
    payload.userId = exuser.id
    return await this.withdrawService.apply(exuser, payload)
  }


  //根据withdrawId查询交易
  @Get('detail')
  @ApiOperation({
    description: '',
    summary: '根据withdrawId查询交易'
  })

  @Responser.handle('Get Withdraw')
  async getWithdrawById(
    @Query('withdrawId') withdrawId: string
  ) {
    const withdraw = await this.withdrawService.getWithdrawByWithdrawId(withdrawId)
    return withdraw
  }

  //分页获取与我相关的交易列表
  @Post('my')
  @ApiOperation({
    description: '',
    summary: '分页获取与我相关的交易列表'
  })
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @Responser.paginate()
  @Responser.handle('Get My Withdraws')
  async getMyWithdraws(
    @ReqUser() user: UserTokenDetail,
    @Body(PermissionPipe, ExposePipe) payload: WithdrawPageQueryDTO
  ) {
    // 假设 pageNum 和 pageSize 的默认值分别为 1 和 10
    const page = payload.pageNum ?? 1;
    const pageSize = payload.pageSize ?? 10;
    const type = payload.type ?? undefined;
    const currency = payload.currency ?? undefined;
    const network = payload.network ?? undefined;

    const exuser = await this.userService.getByOpenid(user.openid)
    const aw = await this.withdrawService.getMyWithdrawList(exuser, page, pageSize, type, currency, network)
    return aw
  }

  //管理员审核提现申请
  @Put('audit')
  @ApiOperation({
    description: '',
    summary: '管理员审核提现申请'
  })
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Audit Withdraw')
  async auditWithdraw(
    @Body() payload: AuditWithdrawDto,
    @ReqUser() auser: AdminTokenDetail,
  ) {
    return await this.withdrawService.auditWithdraw(payload, auser.id)
  }





}



