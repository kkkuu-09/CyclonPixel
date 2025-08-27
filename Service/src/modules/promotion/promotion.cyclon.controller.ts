import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { PromotionService } from './promotion.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
  CompletePromotionDTO,
  CyclonpixelCompletePromotionDTO,
  PromotionCompletePageQueryDTO,
  PromotionDTO,
  PromotionLogPageQueryDTO,
  PromotionPageQueryDTO,
  PromotionPageResult,
  PromotionQueryDTO
} from './promotion.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { Promotion, PromotionModelType, PromotionType } from './promotion.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'

@ApiTags('CYCLONPIXEL用户接口')
@Controller('cyclonpixel/promotion')
export class CyclonpixelPromotionController {
  constructor(
    private readonly promotionService: PromotionService,
    private readonly userService: UserService
  ) { }

  @Post('complete')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '完成推广任务'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('complete Promotion')
  async complete(@ReqUser() auth: UserTokenDetail, @Body() promotion: CyclonpixelCompletePromotionDTO) {
    const user = await this.userService.getByOpenid(auth.openid)
    return this.promotionService.complete(user.id, promotion.promotionId, promotion.remark)
  }

  @Get('available')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取用户可完成任务'
  })
  @Responser.handle('Get avail Promotions')
  async getAvailablePromotions(@ReqUser() auth: UserTokenDetail) {
    const user = await this.userService.getByOpenid(auth.openid)
    return this.promotionService.getUserAvailableList(user.id)
  }

  //计算总推广佣金
  @Get('total')
  @ApiBearerAuth()
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '用户总收益',
    summary: '获取用户总收益'
  })
  @Responser.handle('Get total commission')
  async getTotalCommission(@ReqUser() auth: UserTokenDetail) {
    const user = await this.userService.getByOpenid(auth.openid)
    return this.promotionService.getTotalCommission(user.id, "")
  }
}
