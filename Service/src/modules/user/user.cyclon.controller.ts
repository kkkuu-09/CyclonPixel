import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { UserService } from './user.service'
import { Responser } from '@app/decorators/responser.decorator'
import { ChangeOrSetPasswordDTO, UserDTO } from './user.dto'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { ReqOriginBody, ReqUser } from '@app/decorators/queryparams.decorator'
import { UserType } from './user.model'

@ApiTags('CYCLONPIXEL用户接口')
@Controller('cyclonpixel/user')
export class UserCyclonpixelController {
  constructor(private readonly userService: UserService) { }

  @Get('userinfo')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取用户详情'
  })
  @Responser.handle('Get User info')
  async getUserInfo(@Req() { user }: { user: UserTokenDetail }) {
    const userDTO = await this.userService.getByOpenid(user.openid).catch((e) => null)
    if (!userDTO) {
      return null
    }

    const { password, paymentPwd, ...safeInfo } = userDTO.dataValues
    return safeInfo
  }

  @Post('paymentPwd')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '修改支付密码'
  })
  @Responser.handle('set paymentpwd')
  async changePaymentPwd(@Req() { user }: { user: UserTokenDetail }, @Body() dto: ChangeOrSetPasswordDTO) {
    await this.userService.setPayemntPwdByOpenid(user.openid, dto.password, dto.oldPassword)
    return
  }

  @Post('openid')
  @ApiOperation({
    description: '',
    summary: '创建用户'
  })
  @Responser.handle('set paymentpwd')
  async createUserByOpenid(@Body() forSwagger: UserDTO, @ReqOriginBody() user: UserType) {
    delete user.password
    delete user.paymentPwd
    await this.userService.findOrCreateByOpenId(user)
    return
  }
}
