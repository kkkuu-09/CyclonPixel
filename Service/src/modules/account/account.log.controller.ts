import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { AccountLogService } from './account.log.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { AccountLogPageQueryDTO } from './account.dto'
import { ParamNumber, QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'

@ApiTags('账户管理')
@Controller('account/log')
export class AccountLogController {
  constructor(private readonly accountLogService: AccountLogService) {}

  @Get()
  // @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '账户日志列表'
  })
  @Responser.paginate()
  @Responser.handle('Get AccountLogs')
  getAccountLogLogs(
    @Query(PermissionPipe, ExposePipe) query: AccountLogPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.accountLogService.page(query)
  }
}
