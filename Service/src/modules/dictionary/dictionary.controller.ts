import { Body, Controller, Delete, Get, Param, Post, Put, Query, Req, UseGuards } from '@nestjs/common'
import { DictionaryService } from './dictionary.service'
import { AdminMaybeGuard } from '@app/guards/admin-maybe.guard'
import { Responser } from '@app/decorators/responser.decorator'
import { PermissionPipe } from '@app/pipes/permission.pipe'
import { ExposePipe } from '@app/pipes/expose.pipe'
import { DictionaryDTO, DictionaryPageQueryDTO, DictionaryPageResult, DictionaryQueryDTO } from './dictionary.dto'
import { ParamNumber, QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator'
import { AdminOnlyGuard } from '@app/guards/admin-only.guard'
import { Dictionary, DictionaryModelType, DictionaryType } from './dictionary.model'
import { IDsDTO } from '@app/models/query.model'
import { ApiBearerAuth, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'

@ApiTags('字典管理')
@Controller('dictionary')
export class DictionaryController {
    constructor(private readonly dictionaryService: DictionaryService) { }

    @Get()
    @UseGuards(AdminMaybeGuard)
    @ApiOperation({
        description: '',
        summary: '字典列表'
    })
    @Responser.paginate()
    @Responser.handle('Get Dictionarys')
    getDictionarys(@Query(PermissionPipe, ExposePipe) query: DictionaryPageQueryDTO) {
        // paginate
        return this.dictionaryService.page(query)
    }

    @Post('all')
    @UseGuards(AdminMaybeGuard)
    @Responser.handle('Get all Dictionarys')
    getAllDictionarys(@QueryParams() { isAuthenticated }: QueryParamsResult, @Body() body: DictionaryPageQueryDTO) {
        return this.dictionaryService.all(body)
    }



    @Get('/value/:key')
    // @UseGuards(AdminMaybeGuard)
    @ApiOperation({
        description: '',
        summary: '获取key对应的配置'
    })
    @ApiParam({
        name: 'key',
        description: 'key',
        required: true
    })
    @Responser.handle('Get Dictionary detail')
    getDictionaryByKey(@Param('key') key: string,
        @Query("relevanceId") relevanceId: string) {
        if (relevanceId) {
            // 确保 relevanceId 被转换为数字
            let rid = parseInt(relevanceId, 10);

            if (isNaN(rid)) {
                throw new Error('relevanceId 必须是一个有效的数字');
            }
            return this.dictionaryService.getValueByKey(key, rid)
        }
        else {
            return this.dictionaryService.getValueByKey(key)
        }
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
    @Responser.handle('Get Dictionary detail')
    getDictionary(@ParamNumber('id') id: number) {
        return this.dictionaryService.get(id)
    }

    @Post()
    @ApiOperation({
        description: '',
        summary: '创建字典'
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('Create Dictionary')
    createDictionary(@Body() dictionary: Dictionary): Promise<DictionaryType> {
        return this.dictionaryService.create(dictionary)
    }

    @Delete()
    // @UseGuards(AdminOnlyGuard)
    @ApiOperation({
        description: '',
        summary: '批量删除字典'
    })
    @Responser.handle('Delete Dictionarys')
    delDictionarys(@Body() body: IDsDTO) {
        return this.dictionaryService.batchRemove(body.ids)
    }

    @Put(':id')
    @ApiOperation({
        description: '',
        summary: '修改字典'
    })
    @ApiParam({
        name: 'id',
        description: 'id',
        required: true,
        type: Number
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('Update Dictionary')
    putDictionary(@ParamNumber('id') id: number, @Body() dictionary: DictionaryDTO) {
        return this.dictionaryService.update(id, dictionary)
    }

    @Delete(':id')
    @ApiOperation({
        description: '',
        summary: '删除字典'
    })
    @ApiParam({
        name: 'id',
        description: 'id',
        required: true,
        type: Number
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('Delete Dictionary')
    delDictionary(@ParamNumber('id') id: number) {
        return this.dictionaryService.remove(id)
    }


    //手动更新价格
    @Post('updateManual')
    @ApiOperation({
        description: '',
        summary: '手动更新价格'
    })
    // @UseGuards(AdminOnlyGuard)
    @Responser.handle('Update Price')
    updatePrice() {
        return this.dictionaryService.updatePrice()
    }













}
