import { SystemService } from './../system/system.service';
import { DictionaryService } from './../dictionary/dictionary.service';
import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { PromotionService } from './promotion.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
  CompletePromotionDTO,
  OpenPromotionCompletePageQueryDTO,
  PromotionCompletePageQueryDTO,
  PromotionDTO,
  PromotionLogPageQueryDTO,
  PromotionPageQueryDTO,
  PromotionPageResult,
  PromotionQueryDTO,
  PromotionTakePageQueryDTO,
  SignPromotionDTO,
  TakeTaskDTO
} from './promotion.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { Promotion, PromotionModelType, PromotionType } from './promotion.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { CyclonpixelService } from '../account/cyclon.service'
import { awardData } from '../account/account.dto'
import { constant } from 'lodash';
import { query } from 'express';
import { sort } from 'shelljs';

@ApiTags('推广任务管理')
@Controller('promotion')
export class PromotionController {
  constructor(
    private readonly userService: UserService,
    private readonly cyclonService: CyclonpixelService,
    private readonly dictionaryService: DictionaryService,
    private readonly systemService: SystemService,
    private readonly promotionService: PromotionService) { }

  @Get()
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '推广任务列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Promotions')
  getPromotions(
    @Query(PermissionPipe, ExposePipe) query: PromotionPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.promotionService.page(query, isUnauthenticated)
  }

  @Get('complete')
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '推广任务完成列表'
  })
  @Responser.paginate()
  @Responser.handle('Get PromotionCompletes')
  getPromotionCompletes(@Query(PermissionPipe, ExposePipe) query: PromotionCompletePageQueryDTO) {
    // paginate
    return this.promotionService.completePage(query)
  }

  @Get('opencomplete')
  @ApiOperation({
    description: '',
    summary: 'openid推广任务完成列表'
  })
  @Responser.paginate()
  @Responser.handle('Get PromotionCompletesByOpenid')

  async getPromotionCompletesByOpenid(
    @Query(PermissionPipe, ExposePipe) query: OpenPromotionCompletePageQueryDTO,
  ) {
    if (!query.openid) {
      throw new Error('openid is required');
    }
    // paginate
    const uxuer = await this.userService.getByOpenid(query.openid);
    query.userId = uxuer.id;
    delete query.openid;
    return this.promotionService.completePage(query)
  }

  @Get('openlog')
  @ApiOperation({
    description: '',
    summary: 'openid推广任务完成奖励列表'
  })
  @Responser.paginate()
  @Responser.handle('Get PromotionLogsByOpenid')

  async getPromotionLogsByOpenid(
    @Query(PermissionPipe, ExposePipe) query: OpenPromotionCompletePageQueryDTO,
  ) {
    if (!query.openid) {
      throw new Error('openid is required');
    }
    // paginate
    const uxuer = await this.userService.getByOpenid(query.openid);
    query.userId = uxuer.id;
    delete query.openid;
    return this.promotionService.logPage(query)
  }

  @Get('mylog')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '我的推广任务完成奖励列表'
  })
  @Responser.paginate()
  @Responser.handle('Get MyPromotionLogs')

  async MyPromotionLogs(
    @ReqUser() user: UserTokenDetail,
    @Query(PermissionPipe, ExposePipe) query: PromotionLogPageQueryDTO
  ) {

    // paginate
    const uxuer = await this.userService.getByOpenid(user.openid);
    query.userId = uxuer.id;
    return this.promotionService.logPage(query)
  }


  @Get('log')
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '推广任务日志列表'
  })
  @Responser.paginate()
  @Responser.handle('Get PromotionCompletes')
  getPromotionLogs(@Query(PermissionPipe, ExposePipe) query: PromotionLogPageQueryDTO) {
    // paginate
    return this.promotionService.logPage(query)
  }

  @Get('take')
  @UseGuards(AdminMaybeGuard)
  @ApiOperation({
    description: '',
    summary: '推广任务接取列表'
  })
  @Responser.paginate()
  @Responser.handle('Get PromotionTake ')
  getPromotionTakes(@Query(PermissionPipe, ExposePipe) query: PromotionTakePageQueryDTO) {
    // paginate
    return this.promotionService.takePage(query)
  }

  @Post('take')
  @ApiOperation({
    description: '',
    summary: '接取推广任务'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('Take Promotion')
  async takePromotion(@ReqUser() user: UserTokenDetail, @Body() promotion: TakeTaskDTO) {
    const exUser = await this.userService.getByOpenid(user.openid);
    if (!exUser) {
      throw new Error('user not found');
    }
    return this.promotionService.TakeTask(exUser.id, promotion.promotionId);
  }

  @Post('complete')
  @ApiOperation({
    description: '',
    summary: '完成推广任务'
  })
  @Responser.handle('complete Promotion')
  async complete(@QueryParams() { visitor: { ip } }: QueryParamsResult, @Body() promotion: CompletePromotionDTO) {
    const res = await this.promotionService.complete(promotion.userId, promotion.promotionId, promotion.remark)
    const user = await this.userService.get(promotion.userId)
    if (!user) {
      throw new Error('user not found')
    }
    //找到实际的promotion任务
    const promotionModel = await this.promotionService.get(promotion.promotionId)
    if (!promotionModel) {
      throw new Error('promotion not found')
    }
    //发放外部奖励
    // if (res.maxTimes > 0) {
    //     const awardinfo = new awardData()
    //     awardinfo.amount = res.score
    //     awardinfo.ip = ip || '127.0.0.1'
    //     awardinfo.tgId = Number(user.openid)
    //     awardinfo.mark = 'promotion complete'
    //     awardinfo.taskId = promotion.promotionId
    //     const awardres = await this.cyclonService.awardCyclonpixelPoints(awardinfo, user.username)
    // }
    // 如果promotion.experience不为空或者0则需要发放经验到user
    if (promotionModel.experience) {
      // 给用户增加经验
      await this.userService.addExperience(promotion.userId, promotionModel.experience);

      // 持续检查升级条件，直到不满足为止
      let currentUser = await this.userService.get(promotion.userId);
      if (!currentUser) {
        throw new Error('user not found');
      }

      while (true) {
        // 获取当前等级对应的升级配置
        const upgradeLevelConfig = await this.systemService.findOne({ key: 'upgrade_level', sort: currentUser.level });
        const defaultLevelConfig = await this.systemService.findOne({ key: 'upgrade_level' });
        let upgradeLevelThreshold = 0;
        if (upgradeLevelConfig) {
          upgradeLevelThreshold = Number(upgradeLevelConfig.value);
        } else if (defaultLevelConfig) {
          upgradeLevelThreshold = Number(defaultLevelConfig.value) * currentUser.level;
        }

        // 判断是否满足升级条件
        if (currentUser.experience >= upgradeLevelThreshold) {
          // 用户升级，level + 1
          await this.userService.upgradeLevel(promotion.userId);
          // 重新获取升级后的用户信息
          currentUser = await this.userService.get(promotion.userId);
          if (!currentUser) {
            throw new Error('user not found after upgrade');
          }
        } else {
          // 不满足升级条件，退出循环
          break;
        }
      }
    }
    return res
  }

  @Post('sign')
  @ApiOperation({
    description: '',
    summary: '签名完成推广任务'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('complete Promotion')
  async signComplete(@ReqUser() user: UserTokenDetail, @QueryParams() { visitor: { ip } }: QueryParamsResult, @Body() signdata: SignPromotionDTO) {
    try {
      const uxuer = await this.userService.getByOpenid(user.openid);
      if (!uxuer) {
        throw new Error('user not found');
      }
      signdata.tgId = Number(user.openid);
      signdata.ip = ip || '127.0.0.1';
      const sign = await this.cyclonService.recordOkxMantleSignHash(uxuer.id, ip || '127.0.0.1', uxuer.username, signdata);
      return sign;
    } catch (error) {
      // 处理异常并返回错误信息
      throw new Error(error)
    }
  }

  @Post('signmovement')
  @ApiOperation({
    description: '',
    summary: '签名完成推广任务'
  })
  @UseGuards(UserOnlyGuard)
  @Responser.handle('complete Promotion')
  async signMovementComplete(@ReqUser() user: UserTokenDetail, @QueryParams() { visitor: { ip } }: QueryParamsResult, @Body() signdata: SignPromotionDTO) {
    try {
      const uxuer = await this.userService.getByOpenid(user.openid);
      if (!uxuer) {
        throw new Error('user not found');
      }
      signdata.tgId = Number(user.openid);
      signdata.ip = ip || '127.0.0.1';
      const sign = await this.cyclonService.recordOkxMovementSignHash(uxuer.id, ip || '127.0.0.1', uxuer.username, signdata);
      return sign;
    } catch (error) {
      // 处理异常并返回错误信息
      throw new Error(error)
    }
  }



  @Get('available')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取用户可完成任务'
  })
  @Responser.handle('Get avail Promotions')
  async getAvailablePromotions(@ReqUser() user: UserTokenDetail) {
    const exuser = await this.userService.getByOpenid(user.openid)
    return this.promotionService.getUserAvailableList(exuser.id)
  }

  @Get('showavailable')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '获取用户可完成任务'
  })
  @Responser.handle('Get avail Promotions')
  async getShowAvailablePromotions(@ReqUser() user: UserTokenDetail) {
    const exuser = await this.userService.getByOpenid(user.openid)
    return this.promotionService.getUserShowAvailableList(exuser.id)
  }

  @Get('detail')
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
  @Responser.handle('Get Promotion Detail')
  getUser(@Query("promotionId") promotionId: number) {
    return this.promotionService.get(promotionId)
  }

  @Get('all')
  @UseGuards(AdminMaybeGuard)
  @Responser.handle('Get all Promotions')
  getAllPromotions(@Query() query: PromotionQueryDTO) {
    return this.promotionService.all(query)
  }

  @Post()
  @ApiOperation({
    description: '',
    summary: '创建推广任务'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create Promotion')
  async createPromotion(@Body() promotion: Promotion): Promise<PromotionType> {
    //检查promotion的currency和netword是否为'',如果是则设置为默认token
    if (promotion.currencyId == 0) {
      const defaultToken = await this.dictionaryService.getDefaultToken()
      if (!defaultToken) {
        throw new Error('default token not found')
      }
      const tokeninfo = JSON.parse(defaultToken.value)
      promotion.currencyId = defaultToken.id
      promotion.currency = tokeninfo.label
      promotion.network = tokeninfo.network
    }
    return this.promotionService.create(promotion)
  }

  @Delete()
  // @UseGuards(AdminOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '批量删除推广任务'
  })
  @Responser.handle('Delete Promotions')
  delPromotions(@Body() body: IDsDTO) {
    return this.promotionService.batchRemove(body.ids)
  }

  @Put(':id')
  @ApiOperation({
    description: '',
    summary: '修改推广任务'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Update Promotion')
  putPromotion(@ParamNumber('id') id: number, @Body() promotion: Promotion) {
    return this.promotionService.update(id, promotion)
  }

  @Delete(':id')
  @ApiOperation({
    description: '',
    summary: '删除推广任务'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Delete Promotion')
  delPromotion(@ParamNumber('id') id: number) {
    return this.promotionService.remove(id)
  }

  @Get('promotionComplete')
  @UseGuards(UserOnlyGuard)
  @ApiOperation({
    description: '',
    summary: '完成详情'
  })
  @ApiParam({
    name: 'id',
    description: 'id',
    required: true,
    type: Number
  })
  @Responser.handle('Get User getPromotionComplete')
  async getPromotionComplete(@ReqUser() user: UserTokenDetail, @Query("promotionId") promotionId: number) {
    const exUser = await this.userService.getByOpenid(user.openid)
    return this.promotionService.getPromotionComplete(exUser.id, promotionId)
  }

}
