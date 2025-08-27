import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { AdminRoleService } from './admin.role.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { AdminRoleDTO, AdminRolePageQueryDTO, AdminRolePageResult, AdminRoleQueryDTO } from './admin.role.dto'
import { ParamNumber, QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { AdminRole, AdminRoleModelType, AdminRoleType } from './admin.role.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'

@ApiTags('角色管理')
@Controller('admin/role')
export class AdminRoleController {
  constructor(private readonly adminRoleService: AdminRoleService) {}

  @Get()
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '角色列表'
  })
  @Responser.paginate()
  @Responser.handle('Get AdminRoles')
  getAdminRoles(
    @Query(PermissionPipe, ExposePipe) query: AdminRolePageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.adminRoleService.page(query, isUnauthenticated)
  }

  @Get('all')
  @UseGuards(AdminMaybeGuard)
  @Responser.handle('Get all AdminRoles')
  async getAllAdminRoles(@Query() query: AdminRoleQueryDTO) {
    const roles = await this.adminRoleService.all(query)
    return [{ id: -1, name: '系统管理员' }, ...roles]
  }

  @Post()
  @ApiOperation({
    description: '',
    summary: '创建角色'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create AdminRole')
  createAdminRole(@Body() adminRole: AdminRole): Promise<AdminRoleType> {
    return this.adminRoleService.create(adminRole)
  }

  @Delete()
  // @UseGuards(AdminOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '批量删除角色'
  })
  @Responser.handle('Delete AdminRoles')
  delAdminRoles(@Body() body: IDsDTO) {
    return this.adminRoleService.batchRemove(body.ids)
  }

  @Put(':id')
  @ApiOperation({
    description: '',
    summary: '修改角色'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Update AdminRole')
  putAdminRole(@ParamNumber('id') id: number, @Body() adminRole: AdminRole) {
    return this.adminRoleService.update(id, adminRole)
  }

  @Delete(':id')
  @ApiOperation({
    description: '',
    summary: '删除角色'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Delete AdminRole')
  delAdminRole(@ParamNumber('id') id: number) {
    return this.adminRoleService.remove(id)
  }
}
