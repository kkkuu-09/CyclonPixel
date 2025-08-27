import { Body, Controller, Delete, forwardRef, Get, HttpException, Inject, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { UserService } from './user.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { BindInviterDTO, ChangeOrSetPasswordDTO, UserDTO, UserPageQueryDTO, UserPageResult } from './user.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { User, UserModelType, UserType } from './user.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'

@ApiTags('用户管理')
@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService
  ) { }

  @Get()
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '用户列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Users')
  getUsers(
    @Query(PermissionPipe, ExposePipe) query: UserPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.userService.page(query, isUnauthenticated)
  }

  @Get('/inviteTree/:id')
  // @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '邀请关系'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  @Responser.handle('Get User invite tree')
  getInviteTree(@ParamNumber('id') id: number) {

    return this.userService.getInviteTree(id)
  }

  @Get(':id')
  // @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '详情'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  @Responser.handle('Get User detail')
  getUser(@ParamNumber('id') id: number) {
    return this.userService.get(id)
  }



  @Get('all')
  @UseGuards(AdminMaybeGuard)
  @Responser.handle('Get all Users')
  getAllUsers(@QueryParams() { isAuthenticated }: QueryParamsResult) {
    return this.userService.all({})
  }

  @Post()
  @ApiOperation({
    description: '',
    summary: '创建用户'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create User')
  createUser(@Body() user: User, @Req() { body }: { body: UserType }): Promise<UserType> {
    return this.userService.create(body)
  }

  @Post('openid')
  @ApiOperation({
    description: '',
    summary: '创建用户'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create User')
  createUserByOpenid(@Body() user: User, @Req() { body }: { body: UserType }): Promise<UserType> {
    return this.userService.create(body)
  }

  @Delete()
  // @UseGuards(AdminOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '批量删除用户'
  })
  @Responser.handle('Delete Users')
  delUsers(@Body() body: IDsDTO) {
    return this.userService.batchRemove(body.ids)
  }

  @Put(':id')
  @ApiOperation({
    description: '',
    summary: '修改用户'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Update User')
  putUser(@ParamNumber('id') id: number, @Body() user: UserDTO, @Req() { body }: { body: UserType }) {
    return this.userService.update(id, body)
  }

  @Delete(':id')
  @ApiOperation({
    description: '',
    summary: '删除用户'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Delete User')
  delUser(@ParamNumber('id') id: number) {
    return this.userService.remove(id)
  }

  // //绑定邀请人
  @Post('bindInviter')
  @ApiOperation({
    description: '',
    summary: '绑定邀请人'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('bindInviter')
  async bindInviter(@Body() body: BindInviterDTO, @ReqUser() user: UserTokenDetail) {
    //判断系统是否开启用户邀请模式
    const exuser = await this.userService.getByOpenid(user.openid)
    //先判断是否有邀请人
    if (exuser.inviterId) {
      throw new Error("You have bound the inviter and cannot bind again")
    }
    const inviter = await this.userService.getInviterByOpenid(body.inviterId)
    const res = await this.userService.bindInviter(exuser.id, inviter.id)
    //完成一个邀请任务.前段调用
    // await this.promotionService.complete(exuser.id, 9)
    return res
  }
}
