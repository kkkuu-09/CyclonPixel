import { AccountService } from '../account/account.service';
import { Body, Controller, Delete, forwardRef, Get, Inject, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { SystemService } from './system.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { SystemChangeDTO, SystemDTO, SystemPageQueryDTO } from './system.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard, AdminTokenDetail } from '@app/guards/admin-only.guard'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { query } from 'express'
import { LnurlService } from '../lnurl/lnurl.service';
import { parsePaymentRequest } from 'invoices';
import { AdminService } from '../auth/admin.service';

@ApiTags('系统设置')
@Controller('system')
export class WithDrawController {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly systemService: SystemService,
    private readonly userService: UserService,
    private readonly adminService: AdminService
  ) { }

  @Get()
  @ApiOperation({
    description: '',
    summary: '配置列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Systems')
  getSystemLogs(
    @Query(PermissionPipe, ExposePipe) query: SystemPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.systemService.page(query)
  }

  @Get('all')
  @ApiOperation({
    description: '',
    summary: '配置列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Systems')
  async getSystemAll(
    @Query(PermissionPipe, ExposePipe) query: SystemPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    const res = await this.systemService.all(query)
    return res
  }


  // 创建配置
  @Post()
  @ApiOperation({
    description: '',
    summary: '创建配置'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create System')
  async createSystem(
    @Body(PermissionPipe, ExposePipe) payload: SystemDTO,
    @ReqUser() user: UserTokenDetail
  ) {
    // 检查 payload 的 value 是否用逗号分隔出多个
    if (payload.value.includes(',')) {
      try {
        // 将 payload.value 用逗号分隔成数组，并去除多余空格和空值
        const valueArray = payload.value.split(',').map(item => item.trim()).filter(item => item !== '');

        if (valueArray.length === 0) {
          // 如果分割后没有有效值，直接返回空结果或抛出错误
          return null; // 或者根据业务需求抛出异常
        }

        // 初始化结果数组，明确类型为 System[]
        const results: SystemDTO[] = [];

        // 遍历 valueArray 添加多条记录
        for (const value of valueArray) {
          // 创建一个新的对象，避免修改原始 payload
          const newPayload: SystemDTO = { ...payload.dataValues, value };

          // 创建一条记录
          const res = await this.systemService.create(newPayload);

          // 将结果添加到结果数组中
          results.push(res);
        }

        // 返回所有创建的结果
        return results;
      } catch (error) {
        // 捕获异常并返回错误信息
        console.error('创建记录时发生错误:', error);
        throw new Error('部分记录创建失败，请检查输入数据');
      }
    } else {
      try {
        // 直接创建单条记录
        const single = await this.systemService.create(payload);
        return single;
      } catch (error) {
        // 捕获异常并返回错误信息
        console.error('创建单条记录时发生错误:', error);
        throw new Error('单条记录创建失败，请检查输入数据');
      }
    }
  }

  //根据systemId查询交易
  @Get('detail')
  @ApiOperation({
    description: '',
    summary: '根据systemId查询交易'
  })

  @Responser.handle('Get System')
  async getSystemById(
    @Query('systemId') systemId: string
  ) {
    const system = await this.systemService.getSystemBySystemId(systemId)
    return system
  }

  //修改配置
  @Put(':systemId')
  @ApiOperation({
    description: '',
    summary: '修改配置'
  })
  @ApiParam({
    name: 'systemId',
    description: '系统ID',
    required: true,
    type: String,
  })
  @Responser.handle('Update System')
  async updateSystem(
    @Body(PermissionPipe, ExposePipe) payload: SystemChangeDTO,
    @ParamNumber('systemId') systemId: number,
    @ReqUser() user: UserTokenDetail
  ) {
    return await this.systemService.update(payload, systemId)
  }

  //删除配置(假删除)
  @Delete()
  @ApiOperation({
    description: '',
    summary: '删除配置'
  })
  @Responser.handle('Delete System')
  async deleteSystem(
    @Query('systemId') systemId: string,
  ) {
    return await this.systemService.delete(systemId)
  }

  //查询下一等级经验值
  @Get('nextLevel')
  @ApiOperation({
    description: '',
    summary: '查询下一等级经验值'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('Get Next Level')
  async getNextLevel(
    @ReqUser() user: UserTokenDetail,
  ) {
    // 获取用户当前经验和等级
    const exUser = await this.userService.getByOpenid(user.openid);
    if (!exUser) {
      throw new Error('user not found');
    }
    // 获取upgrade_level系统配置
    const upgradeLevelConfig = await this.systemService.findOne({ key: 'upgrade_level', sort: exUser.level });
    const defaultLevelConfig = await this.systemService.findOne({ key: 'upgrade_level' });
    let upgradeLevelThreshold = 0;
    if (upgradeLevelConfig) {
      upgradeLevelThreshold = Number(upgradeLevelConfig.value);
    }
    else if (defaultLevelConfig) {
      upgradeLevelThreshold = Number(defaultLevelConfig.value) * exUser.level;
    }
    return upgradeLevelThreshold;
  }

}



