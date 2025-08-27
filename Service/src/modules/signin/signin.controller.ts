/**
 * @file SignIn controller
 * @module module/signin/controller
 * @author Antorny <https://github.com/surmon-china>
 */

import _trim from 'lodash/trim'
import _isUndefined from 'lodash/isUndefined'
import { Controller, Get, Put, Post, Delete, Query, Body, UseGuards } from '@nestjs/common'
import { Throttle, seconds } from '@nestjs/throttler'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { Responser } from '@app/decorators/responser.decorator'
import { QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { PaginateResult, PaginateQuery, PaginateOptions } from '@app/utils/paginate'
import { EmailService } from '@app/processors/helper/helper.service.email'
import { numberToBoolean } from '@app/transformers/value.transformer'
import { SignInPaginateQueryDTO } from './signin.dto'
import { SignIn, SignInType } from './signin.model'
import { SignInService } from './signin.service'
import * as APP_CONFIG from '@app/app.config'
import { UserService } from '../user/user.service'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { SignInTypes } from '@app/constants/biz.constant'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

@ApiTags('签到')
@Controller('signin')
export class SignInController {
    constructor(
        // eslint-disable-next-line prettier/prettier
        private readonly signinService: SignInService,
        private readonly userService: UserService
    ) { }

    @Get()
    @UseGuards(UserOnlyGuard)
    @ApiOperation({
        description: '',
        summary: '签到列表'
    })
    @Responser.paginate()
    @Responser.handle('Get SignIns')
    async getSignInLogs(
        @Query(PermissionPipe, ExposePipe) query: SignInPaginateQueryDTO,
        @ReqUser() user: UserTokenDetail,
    ) {

        const exuser = await this.userService.getByOpenid(user.openid)
        query.user = exuser.id
        // paginate
        return this.signinService.page(query)
    }

    //签到
    @Post()
    @UseGuards(UserOnlyGuard)
    @Throttle({ default: { ttl: seconds(30), limit: 5 } })
    @Responser.handle('Create signin')
    async createSignIn
        (@ReqUser() user: UserTokenDetail,
            @Body() signin: SignIn,
        ): Promise<SignInType> {
        const exuser = await this.userService.getByOpenid(user.openid)
        signin.user = exuser.id
        signin.type = SignInTypes.SignIn
        //格式化为数字
        signin.year = Number(signin.year)
        signin.month = Number(signin.month)
        signin.promotion = Number(signin.promotion)
        const result = await this.signinService.create(signin)


        return result
    }

    //补签
    @Post('resignin')
    @UseGuards(UserOnlyGuard)
    @Throttle({ default: { ttl: seconds(30), limit: 5 } })
    @Responser.handle('Sign-in replenishment')
    async reSignIn(
        @ReqUser() user: UserTokenDetail,
        @Body() signin: SignIn,
    ): Promise<SignInType> {
        const exuser = await this.userService.getByOpenid(user.openid)
        signin.user = exuser.id
        signin.type = SignInTypes.ReSignIn
        const result = await this.signinService.resignin(signin)


        return result
    }

    // @Delete()
    // @UseGuards(UserOnlyGuard)
    // @Responser.handle('Delete signins')
    // deleteSignIns(@Body() body: SignInsDTO) {
    //   return this.signinService.batchDelete(body.signin_ids)
    // }

    // @Put(':id')
    // @UseGuards(UserOnlyGuard)
    // @Responser.handle('Update signin')
    // putSignIn(@QueryParams() { params }: QueryParamsResult, @Body() signin: SignIn): Promise<SignIn> {
    //   return this.signinService.update(params.id, signin)
    // }

    // @Delete(':id')
    // @UseGuards(UserOnlyGuard)
    // @Responser.handle('Delete signin')
    // deleteSignIn(@QueryParams() { params }: QueryParamsResult) {
    //   return this.signinService.delete(params.id)
    // }
}
