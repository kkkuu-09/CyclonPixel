import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { CyclonpixelService } from './cyclon.service'
import { AccountService } from './account.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
  AccountChangeByAdminDTO,
  AccountChangeByPassword,
  AccountChangeDTO,
  AccountChangeWithPassword,
  AccountDTO,
  AccountPageQueryDTO,
  AccountPageResult,
  AccountQueryDTO,
  addressProfile,
  userProfile
} from './account.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { Account, AccountModelType, AccountType } from './account.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'

@ApiTags('CYCLONPIXEL用户接口')
@Controller('cyclonpixel/account')
export class CyclonpixelAccountController {
  constructor(
    private readonly accountService: AccountService,
    private readonly userService: UserService,
    private readonly cyclonService: CyclonpixelService
  ) { }

  @Post('recharge')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '充值'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account Recharge')
  async recharge(@ReqUser() user: UserTokenDetail, @Body() payload: AccountChangeDTO) {
    const userDto = await this.userService.getByOpenid(user.openid)
    return this.accountService.recharge(userDto.id, payload)
  }

  @Post('charge')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '账号密码支付'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account charge')
  async chargeByPassword(@ReqUser() user: UserTokenDetail, @Body() payload: AccountChangeWithPassword) {
    const userDto = await this.accountService.checkPaymentByOpenid(user.openid, payload.password)
    return this.accountService.charge(userDto.id, payload)
  }

  @Post('withdraw')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '账号密码提现'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account withdraw')
  async withdrawByPassword(@ReqUser() user: UserTokenDetail, @Body() payload: AccountChangeWithPassword) {
    const userDto = await this.accountService.checkPaymentByOpenid(user.openid, payload.password)
    return this.accountService.withdraw(userDto.id, payload)
  }

  @Post('refund')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '偿还'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account refund')
  async refund(@ReqUser() user: UserTokenDetail, @Body() payload: AccountChangeDTO) {
    const userDto = await this.userService.getByOpenid(user.openid)
    return this.accountService.refund(userDto.id, payload)
  }

  @Post('payback')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '退款回余额'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Account payback')
  async payback(@ReqUser() user: UserTokenDetail, @Body() payload: AccountChangeDTO) {
    const userDto = await this.userService.getByOpenid(user.openid)
    return this.accountService.payback(userDto.id, payload)
  }

  /**
   * 获取用户账户信息
   */
  @Get('profile')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取用户账户信息'
  })
  @Responser.handle('Account Profile')
  async getInfo(@QueryParams() { visitor: { ip } }: QueryParamsResult, @ReqUser() user: UserTokenDetail) {
    const exuser = await this.userService.getByOpenid(user.openid)
    return this.cyclonService.getUserCyclonpixel(Number(user.openid), ip || '127.0.0.1', exuser.username)
  }

  /**
   * 创建用户profile
   */
  @Post('profile')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '创建用户profile'
  })
  @Responser.handle('Create Account Profile')
  async createProfile(@QueryParams() { visitor: { ip } }: QueryParamsResult, @ReqUser() user: UserTokenDetail, @Body() payload: userProfile) {
    const exuser = await this.userService.getByOpenid(user.openid)
    payload.tgId = Number(user.openid)
    payload.tgName = exuser.username
    payload.ip = ip || '127.0.0.1'
    return this.cyclonService.createProfile(payload)
  }

  /**
   * 绑定okxaddress
   */
  @Post('bandokxaddress')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '绑定okxaddress'
  })
  @Responser.handle('Bind okxaddress')
  async bindOkxAddress(@QueryParams() { visitor: { ip } }: QueryParamsResult, @ReqUser() user: UserTokenDetail, @Body() payload: addressProfile) {
    const exuser = await this.userService.getByOpenid(user.openid)
    payload.tgId = Number(user.openid)
    payload.ip = ip || '127.0.0.1'
    return this.cyclonService.connectOkxMantleEvmAddress(payload, exuser.username)
  }

  /**
 * 绑定Movementaddress
 */
  @Post('bandaptosaddress')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '绑定aptosaddress'
  })
  @Responser.handle('Bind aptos_address')
  async bindAptosAddress(@QueryParams() { visitor: { ip } }: QueryParamsResult, @ReqUser() user: UserTokenDetail, @Body() payload: addressProfile) {
    const exuser = await this.userService.getByOpenid(user.openid)
    payload.tgId = Number(user.openid)
    payload.ip = ip || '127.0.0.1'
    return this.cyclonService.connectAptosAddress(payload, exuser.username)
  }
}

