import { Body, Controller, Delete, Get, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { LngService } from './lng.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import {
    CompleteLngDTO,
    LngDTO,
    LngPageQueryDTO,
    LngPageResult,
    LngQueryDTO
} from './lng.dto'
import { ParamNumber, QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { IDsDTO } from '@app/models/query.model'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { Lng, LngType } from './lng.model'
import { get } from 'lodash'

@ApiTags('Lng')
@Controller('lng')
export class LngController {
    constructor(private readonly lngService: LngService) { }

    @Get()
    @UseGuards(AdminMaybeGuard)
    @ApiOperation({
        description: '',
        summary: '推广任务列表'
    })
    @Responser.paginate()
    @Responser.handle('Get Lngs')
    getLngs(
        @Query(PermissionPipe, ExposePipe) query: LngPageQueryDTO,
        @QueryParams() { isUnauthenticated }: QueryParamsResult
    ) {
        // paginate
        return this.lngService.page(query, isUnauthenticated)
    }

    @Post('complete')
    @ApiOperation({
        description: '',
        summary: '完成推广任务'
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('complete Lng')
    complete(@Body() lng: CompleteLngDTO) {
        return this.lngService.complete(lng.userId, lng.lngId, lng.remark)
    }

    @Get('available/:userId')
    // @UseGuards(AdminMaybeGuard)
    @ApiOperation({
        description: '',
        summary: '获取用户可完成任务'
    })
    @Responser.handle('Get avail Lngs')
    getAvailableLngs(@ParamNumber('userId') userId: number) {
        return this.lngService.getUserAvailableList(userId)
    }

    //   @Get(':id')
    //   // @UseGuards(AdminMaybeGuard)
    //   @ApiOperation({
    //     description: '',
    //     summary: '详情'
    //   })
    //   @ApiParam({
    //     name: 'id',
    //     description: 'id',
    //     required: true,
    //     type: Number
    //   })
    //   @Responser.handle('Get User detail')
    //   getUser(@ParamNumber('id') id: number) {
    //     return this.lngService.get(id)
    //   }

    @Get('all')
    @UseGuards(AdminMaybeGuard)
    @Responser.handle('Get all Lngs')
    getAllLngs(@Query() query: LngQueryDTO) {
        return this.lngService.all(query)
    }

    @Post()
    @ApiOperation({
        description: '',
        summary: '创建推广任务'
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('Create Lng')
    createLng(@Body() lng: Lng): Promise<LngType> {
        return this.lngService.create(lng)
    }

    @Delete()
    // @UseGuards(AdminOnlyGuard)
    @ApiOperation({
        description: '',
        summary: '批量删除推广任务'
    })
    @Responser.handle('Delete Lngs')
    delLngs(@Body() body: IDsDTO) {
        return this.lngService.batchRemove(body.ids)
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
    @Responser.handle('Update Lng')
    putLng(@ParamNumber('id') id: number, @Body() lng: Lng) {
        return this.lngService.update(id, lng)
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
    @Responser.handle('Delete Lng')
    delLng(@ParamNumber('id') id: number) {
        return this.lngService.remove(id)
    }

    @Get('test')
    getInfoTest() {
        return this.lngService.getinfo()
    }

    //创建钱包
    @Post('wallet')
    createWallet() {
        return this.lngService.createWallet()
    }

    //获取钱包信息
    @Get('walletinfo')
    getWalletInfo() {
        return this.lngService.getWalletInfo()
    }

    //获取钱包状态
    @Get('walletstatus')
    getWalletStatus() {
        return this.lngService.getWalletStatus()
    }

    //测试创建地址
    @Get('address')
    createAddress() {
        return this.lngService.createAddress()
    }

    //获取地址列表
    @Get('addresslist')
    getAddressList() {
        return this.lngService.getAddressList()
    }

    @Get('balance')
    getBalance() {
        return this.lngService.getBalance()
    }
}
