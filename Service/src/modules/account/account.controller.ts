import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { AccountService } from './account.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
  AccountChangeByAdminDTO,
  AccountChangeByPassword,
  AccountDTO,
  AccountPageQueryDTO,
  AccountPageResult,
  AccountQueryDTO
} from './account.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqAdmin, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard, AdminTokenDetail } from '@app/guards/admin-only.guard'
import { Account, AccountModelType, AccountType } from './account.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { AccountCheckService } from './account.check.service'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { AdminService } from '../auth/admin.service'

@ApiTags('账户管理')
@Controller('account')
export class AccountController {
  constructor(
    private readonly accountService: AccountService,
    private readonly userService: UserService,
    private readonly accountCheckService: AccountCheckService
  ) { }

  @Get()
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '账户列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Accounts')
  getAccounts(
    @Query(PermissionPipe, ExposePipe) query: AccountPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.accountService.page(query, isUnauthenticated)
  }


  @Get('detail')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取账户'
  })
  @Responser.handle('Get Account')
  async getAccount(
    @Query('network') network: string,
    @Query('token') token: string,
    // @Body() body: AccountDTO,
    // @Req() req: Request,
    // @Res() res: Response,)
    @ReqUser() user: UserTokenDetail
  ) {
    // paginate
    const exuser = await this.userService.getByOpenid(user.openid)
    const account = await this.accountService.getUserByTypeAndCreate(exuser, token, network)
    return account
  }

  @Get('info')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取账户信息'
  })
  @Responser.handle('Get Account')
  async getAccountInfo(
    @Query('accountId') accountId: number,
    @Query('login') login: string,
    @ReqUser() user: UserTokenDetail
  ) {
    // paginate
    const exuser = await this.userService.getByOpenid(user.openid)
    const account = await this.accountService.getAccountByIdAndAuth(accountId, exuser.id)

    return account
  }

  @Get('check')
  // @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '对账'
  })
  @Responser.handle('check Accounts')
  check() {
    // paginate
    return this.accountCheckService.check()
  }

  @Get('all')
  @UseGuards(AdminMaybeGuard)
  @Responser.handle('Get all Accounts')
  getAllAccounts(@Query() query: AccountQueryDTO) {
    const userId = query.userId;
    if (isNaN(Number(userId))) {
      // 处理可以转换为数字的情况
      throw new Error('参数错误');
    } else if (userId === undefined) {
      // 处理 undefined 的情况
      throw new Error('参数错误');
    }
    return this.accountService.all(query)
  }

  @Post('recharge')
  @ApiOperation({
    description: '',
    summary: '充值'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account Recharge')
  recharge(@Body() payload: AccountChangeByAdminDTO) {
    return this.accountService.recharge(payload.userId, payload)
  }

  @Post('admin/recharge')
  @ApiOperation({
    description: '',
    summary: '充值'
  })
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account Recharge')
  async adminRecharge(@ReqAdmin() admin: AdminTokenDetail, @Body() payload: AccountChangeByAdminDTO) {
    return this.accountService.recharge(payload.userId, { ...payload, adminId: admin.id })
  }

  @Post('charge')
  @ApiOperation({
    description: '',
    summary: '支付'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account charge')
  charge(@Body() payload: AccountChangeByAdminDTO) {
    return this.accountService.charge(payload.userId, payload)
  }

  @Post('withdraw')
  @ApiOperation({
    description: '',
    summary: '提现'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account withdraw')
  withdraw(@Body() payload: AccountChangeByAdminDTO) {
    return this.accountService.withdraw(payload.userId, payload)
  }

  @Post('chargeAndAuth')
  @ApiOperation({
    description: '',
    summary: '账号密码支付'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account charge')
  async chargeByPassword(@Body() payload: AccountChangeByPassword) {
    const user = await this.accountService.checkUserWithPassword(payload.username, payload.password)
    return this.accountService.charge(user.id, payload)
  }

  @Post('withdrawAndAuth')
  @ApiOperation({
    description: '',
    summary: '账号密码提现'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account withdraw')
  async withdrawByPassword(@Body() payload: AccountChangeByPassword) {
    const user = await this.accountService.checkUserWithPassword(payload.username, payload.password)
    return this.accountService.withdraw(user.id, payload)
  }

  @Post('refund')
  @ApiOperation({
    description: '',
    summary: '偿还'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account refund')
  refund(@Body() payload: AccountChangeByAdminDTO) {
    return this.accountService.refund(payload.userId, payload)
  }

  // @Delete()
  // // @UseGuards(AdminOnlyGuard)
  // @ApiOperation({
  //   description: '',
  //   summary: '批量删除账户'
  // })
  // @Responser.handle('Delete Accounts')
  // delAccounts(@Body() body: IDsDTO) {
  //   return this.accountService.batchRemove(body.ids)
  // }

  // @Put(':id')
  // @ApiOperation({
  //   description: '',
  //   summary: '修改账户'
  // })
  // @ApiParam({
  //   name: 'id',
  //   description: 'id',
  //   required: true,
  //   type: Number
  // })
  // // @UseGuards(AdminOnlyGuard)
  // @Responser.handle('Update Account')
  // putAccount(@ParamNumber('id') id: number, @Body() promotion: Account) {
  //   return this.accountService.update(id, promotion)
  // }

  // @Delete(':id')
  // @ApiOperation({
  //   description: '',
  //   summary: '删除账户'
  // })
  // @ApiParam({
  //   name: 'id',
  //   description: 'id',
  //   required: true,
  //   type: Number
  // })
  // // @UseGuards(AdminOnlyGuard)
  // @Responser.handle('Delete Account')
  // delAccount(@ParamNumber('id') id: number) {
  //   return this.accountService.remove(id)
  // }
}
