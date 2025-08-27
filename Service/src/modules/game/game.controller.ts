import { AccountService } from '../account/account.service';
import { Body, Controller, Delete, forwardRef, Get, Inject, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { GameService } from './game.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { GameChangeDTO, GameDTO, GamePageQueryDTO } from './game.dto'
import { ParamNumber, QueryParams, QueryParamsResult, ReqUser } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard, AdminTokenDetail } from '@app/guards/admin-only.guard'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { UserOnlyGuard, UserTokenDetail } from '@app/guards/user-only.guard'
import { UserService } from '../user/user.service'
import { query } from 'express'
import { LnurlService } from '../lnurl/lnurl.service';
import { parsePaymentRequest } from 'invoices';
import { AdminService } from '../auth/admin.service';

@ApiTags('游戏设置')
@Controller('Game')
export class GameController {
  constructor(
    @Inject(forwardRef(() => AccountService))
    private readonly accountService: AccountService,
    private readonly GameService: GameService,
    private readonly userService: UserService,
    private readonly adminService: AdminService
  ) { }

  @Get()
  @ApiOperation({
    description: '',
    summary: '游戏列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Games')
  getGameLogs(
    @Query(PermissionPipe, ExposePipe) query: GamePageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    return this.GameService.page(query)
  }

  @Get('all')
  @ApiOperation({
    description: '',
    summary: '游戏列表'
  })
  @Responser.paginate()
  @Responser.handle('Get Games')
  async getGameAll(
    @Query(PermissionPipe, ExposePipe) query: GamePageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult
  ) {
    // paginate
    const res = await this.GameService.all(query)
    return res
  }


  // 创建游戏
  @Post()
  @ApiOperation({
    description: '',
    summary: '创建游戏'
  })
  // @UseGuards(AdminOnlyGuard)
  @Responser.handle('Create Game')
  async createGame(
    @Body(PermissionPipe, ExposePipe) payload: GameDTO,
    @ReqUser() user: UserTokenDetail
  ) {
    // 检查 payload 的 value 是否用逗号分隔出多个

    const Game = await this.GameService.create(payload)
    return Game
  }

  //根据GameId查询详情
  @Get('detail')
  @ApiOperation({
    description: '',
    summary: '根据GameId查询详情'
  })

  @Responser.handle('Get Game')
  async getGameById(
    @Query('GameId') GameId: string
  ) {
    const Game = await this.GameService.getGameByGameId(GameId)
    return Game
  }

  //修改游戏
  @Put(':GameId')
  @ApiOperation({
    description: '',
    summary: '修改游戏'
  })
  @ApiParam({
    name: 'GameId',
    description: '游戏ID',
    required: true,
    type: String,
  })
  @Responser.handle('Update Game')
  async updateGame(
    @Body(PermissionPipe, ExposePipe) payload: GameChangeDTO,
    @ParamNumber('GameId') GameId: number,
    @ReqUser() user: UserTokenDetail
  ) {
    return await this.GameService.update(payload, GameId)
  }

  //删除游戏(假删除)
  @Delete()
  @ApiOperation({
    description: '',
    summary: '删除游戏'
  })
  @Responser.handle('Delete Game')
  async deleteGame(
    @Query('GameId') GameId: string,
  ) {
    return await this.GameService.delete(GameId)
  }

}



