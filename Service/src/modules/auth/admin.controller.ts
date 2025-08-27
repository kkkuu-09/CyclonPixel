import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { AdminService } from './admin.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { AdminDTO, AdminPageQueryDTO, AdminPageResult, AdminQueryDTO } from './admin.dto'
import { ParamNumber, QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { Admin, ADMIN_SP_ROLE_ID, AdminModelType, AdminType } from './admin.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import {AdminRoleService} from './admin.role.service'

@ApiTags('管理员管理')
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService, private readonly roleService: AdminRoleService) {}

  @Get()
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '管理员列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Admins')
  async getAdmins(
    @Query(PermissionPipe, ExposePipe) query: AdminPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    const result = await this.adminService.page(query, isUnauthenticated)
    const { rows } = result
    for (let i =0; i <  rows.length; i++) {
      const item = rows[i].dataValues
      if (item.roleId === ADMIN_SP_ROLE_ID.ADMIN) {
        item.roleName = '系统管理员'
      } else {
        const roleName = await this.roleService.get(item.roleId).then(r => r.name).catch(e => '')
        item.roleName = roleName
      }
      delete item.password
      rows[i] =item
    }
    return result
  }

  // @Get('all')
  // @UseGuards(AdminMaybeGuard)
  // @Responser.handle('Get all Admins')
  // getAllAdmins(@Query() query: AdminQueryDTO) {
  //   return this.adminService.all(query)
  // }

  @Post()
  @ApiOperation({
    description: '',
    summary: '创建管理员'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create Admin')
  createAdmin(@Body() admin: Admin, @Req() { body }: { body: AdminType }): Promise<AdminType> {
    return this.adminService.create(body)
  }

  @Delete()
  // @UseGuards(AdminOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '批量删除管理员'
  })
  @Responser.handle('Delete Admins')
  delAdmins(@Body() body: IDsDTO) {
    return this.adminService.batchRemove(body.ids)
  }

  @Put(':id')
  @ApiOperation({
    description: '',
    summary: '修改管理员'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Update Admin')
  putAdmin(@ParamNumber('id') id: number, @Body() admin: Admin) {
    return this.adminService.update(id, admin)
  }

  @Delete(':id')
  @ApiOperation({
    description: '',
    summary: '删除管理员'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Delete Admin')
  delAdmin(@ParamNumber('id') id: number) {
    return this.adminService.remove(id)
  }
}
