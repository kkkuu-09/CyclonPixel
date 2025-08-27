import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { Responser } from '@app/decorators/responser.decorator';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { GroupSearchGameByLabelQueryDTO, LabelDTO, LabelPageQueryDTO, LabelQueryDTO, modifyGameLabelDto, newLabelDTO } from './label.dto';
import { LabelService } from './label.service';
import { PermissionPipe } from '@app/pipes/permission.pipe';
import { ExposePipe } from '@app/pipes/expose.pipe';
import { QueryParams, QueryParamsResult } from '@app/decorators/queryparams.decorator';

@ApiTags('标签管理')
@Controller('Label')
export class LabelController {
  constructor(private readonly labelService: LabelService) { }

  @Get()
  @ApiOperation({ summary: '获取标签列表' })
  @Responser.paginate()
  @Responser.handle('获取标签列表')
  async getLabels(
    @Query(PermissionPipe, ExposePipe) query: LabelPageQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult) {
    return this.labelService.page(query);
  }

  @Get('all')
  @ApiOperation({ summary: '获取全部标签列表' })
  @Responser.paginate()
  @Responser.handle('获取全部标签列表')
  async getAllLabels(
    @Query(PermissionPipe, ExposePipe) query: LabelQueryDTO,
    @QueryParams() { isUnauthenticated }: QueryParamsResult) {
    return this.labelService.all(query);
  }

  @Post()
  @ApiOperation({ summary: '创建标签' })
  @Responser.handle('创建标签')
  async createLabel(@Body() payload: newLabelDTO) {
    return this.labelService.create(payload);
  }

  @Get('detail')
  @ApiOperation({ summary: '获取标签详情' })
  @Responser.handle('获取标签详情')
  async getLabelById(@Query('id') id: string) {
    return this.labelService.findOne({ id });
  }

  @Put('update')
  @ApiOperation({ summary: '更新标签' })
  @Responser.handle('更新标签')
  async updateLabel(@Query('id') id: string, @Body() payload: LabelDTO) {
    return this.labelService.update(payload, Number(id));
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除标签' })
  @Responser.handle('删除标签')
  async deleteLabel(@Param('id') id: string) {
    return this.labelService.delete(id);
  }

  @Get('groupSearchGameByLabel')
  @ApiOperation({ summary: '根据标签分组搜索游戏' })
  @Responser.handle('根据标签分组搜索游戏')
  async groupSearchGameByLabel(@Query() query: GroupSearchGameByLabelQueryDTO) {
    return this.labelService.groupSearchGameByLabel(query);
  }

  /**
   * 修改游戏标签

   */
  @Put('modifyGameLabel')
  @ApiOperation({ summary: '修改游戏标签' })
  @Responser.handle('修改游戏标签')
  async modifyGameLabel(@Body() payload: modifyGameLabelDto,
  ) {
    return this.labelService.modifyGameLabel(payload);
  }
}



