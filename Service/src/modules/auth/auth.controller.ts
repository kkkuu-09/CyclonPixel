/**
 * @file Auth controller
 * @module module/auth/controller
 * @author Antorny <https://github.com/surmon-china>
 */

import { Controller, Get, Put, Post, Body, UseGuards, HttpStatus, Req } from '@nestjs/common'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { IPService } from '@app/processors/helper/helper.service.ip'
import { EmailService } from '@app/processors/helper/helper.service.email'
import { Responser } from '@app/decorators/responser.decorator'
import { QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { AuthLoginDTO, AdminUpdateDTO, UserAuthLoginDTO } from './auth.dto'
import { AuthService } from './auth.service'
import { TokenResult } from './auth.interface'
import { AdminType } from './admin.model'
import { APP } from '@app/app.config'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { UserService } from '../user/user.service'
import { UserType } from '../user/user.model'
import { CyclonpixelService } from '../account/cyclon.service'
import { userProfile } from '../account/account.dto'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly ipService: IPService,
    private readonly emailService: EmailService,
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly cyclonService: CyclonpixelService
  ) { }

  @Post('login')
  @Responser.handle({ message: 'Login', error: HttpStatus.BAD_REQUEST })
  async login(
    @QueryParams() { visitor: { ip } }: QueryParamsResult,
    @Body() body: AuthLoginDTO
  ): Promise<TokenResult> {
    const token = await this.authService.adminLogin(body.username, body.password)
    if (ip) {
      // this.ipService.queryLocation(ip).then((location) => {
      //     const subject = `App has a new login activity`
      //     const locationText = location ? [location.country, location.region, location.city].join(' · ') : 'unknow'
      //     const content = `${subject}. IP: ${ip}, location: ${locationText}`
      //     this.emailService.sendMailAs(APP.NAME, {
      //         to: APP.ADMIN_EMAIL,
      //         subject,
      //         text: content,
      //         html: content
      //     })
      // })
    }
    return token
  }

  @ApiTags('CYCLONPIXEL用户接口')
  @Post('login/user')
  @ApiOperation({
    description: '',
    summary: '登录'
  })
  @Responser.handle({ message: 'Login', error: HttpStatus.BAD_REQUEST })
  async userLogin(
    @QueryParams() { visitor: { ip } }: QueryParamsResult,
    @Body() body: UserAuthLoginDTO,
  ): Promise<TokenResult> {



    //先判断是否已经注册
    const user = await this.userService.checkByOpenid(body.openid as string)
    const newbody = body.dataValues
    //如果没有注册就直接注册
    if (!user) {


      const newuser = await this.userService.create(newbody)
      //同时注册一个porfile
      const profile = new userProfile()
      profile.ip = ip || ''
      profile.tgId = Number(newuser.openid)
      profile.tgName = newuser.username
      if (body.startapp) {
        profile.startapp = body.startapp
      }
      console.log("check createProfile with okx invite:" + JSON.stringify(profile))
      const prores = await this.cyclonService.createProfile(profile)
      console.log(prores)
    }


    const token = await this.authService.createUserTokenByOpenid(body.openid as string)

    return token
  }

  // check token
  @Post('check')
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Check token')
  checkToken(): string {
    return 'ok'
  }

  // refresh token
  @Post('renewal')
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Renewal token')
  async renewalToken(@Req() req: any): Promise<TokenResult> {
    return this.authService.createToken(req.user.username)
  }

  @Get('admin')
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Get admin profile')
  getAdminProfile(@Req() req: any): Promise<AdminType> {
    return this.authService.getAdminProfile(req.user.username)
  }

  @Put('admin')
  @UseGuards(AdminOnlyGuard)
  @Responser.handle('Update admin profile')
  putAdminProfile(@Body() adminProfile: AdminUpdateDTO): Promise<AdminType> {
    return this.authService.putAdminProfile(adminProfile)
  }
}
