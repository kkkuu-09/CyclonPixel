import { ThreadPostIdDTO } from '../disqus/disqus.dto';
import { IsBoolean, IsBooleanString, IsNotEmpty } from 'class-validator'
/**
 * @file Label dto
 * @module module/Label/dto
 * @author Surmon <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { PaginateResult } from '@app/utils/paginate'
import { Label } from './label.model';




export class LabelDTO extends Label {
  @ApiProperty({
    description: '标签id，多个用,分隔'
  })
  @IsNotEmpty()
  LabelId: string

}

export class newLabelDTO extends Label {

}


export class LabelChangeDTO extends LabelDTO {

  @ApiProperty({
    description: '更新配置id'
  })
  lId?: number

}

export class LabelQueryDTO extends PartialType(PickType(Label, ['LabelName', 'state'])) {
}

export class LabelPageQueryDTO extends IntersectionType(LabelQueryDTO, PaginateOptionDTO) {
}


export class LabelListResult {
  @ApiProperty({
    description: '',
    type: [Label]
  })
  data: Label[]
}

export class LabelPageResult extends LabelListResult {
  @ApiProperty({
    description: '',
    type: () => PaginateResult<Label>
  })
  pagination: PaginateResult<Label>
}

export class GroupSearchGameByLabelQueryDTO extends LabelPageQueryDTO {
  @ApiPropertyOptional({
    description: '标签id'
  })
  labelId?: number
}

export class modifyGameLabelDto {
  @ApiProperty({
    description: '游戏标签 ID'
  })
  @IsNotEmpty()
  gameLabelId: number
  @ApiProperty({
    description: '标签 ID'
  })
  @IsNotEmpty()
  labelId: number
  @ApiProperty({
    description: '游戏 ID'
  })
  @IsNotEmpty()
  gameId: number
  @ApiProperty({
    description: '显示顺序'
  })
  @IsNotEmpty()
  displayOrder: number
}

