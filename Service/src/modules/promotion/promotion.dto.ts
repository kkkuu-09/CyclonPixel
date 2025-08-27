import { ApiPropertyOptional, OmitType, PickType } from '@nestjs/swagger'
/**
 * @file Promotion dto
 * @module module/Promotion/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, IntersectionType, PartialType } from '@nestjs/swagger'
import { Promotion } from './promotion.model'
import { PaginateResult } from '@app/utils/paginate'
import { Transform } from 'class-transformer'
import { unknownToBoolean, unknownToNumber } from '@app/transformers/value.transformer'
import { PromotionComplete } from './promotion.complete.model'
import { PromotionLog } from './promotion.log.model'
import { signData } from '../account/account.dto'
import { PromotionTake } from './promotion.take.model'

export class PromotionDTO extends Promotion { }

export class PromotionQueryDTO extends PartialType(PickType(Promotion, ['id', 'name', 'link', 'type', 'defaultType'])) {
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToNumber(value))
  type?: number
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToBoolean(value))
  isActive?: boolean
}

export class PromotionCompleteQueryDTO extends PartialType(PickType(PromotionComplete, ['userId', 'promotionId'])) {
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToBoolean(value))
  _clear?: boolean
}
export class PromotionLogQueryDTO extends PartialType(PickType(PromotionLog, ['userId', 'promotionId', 'promotionType'])) {
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToBoolean(value))
  _clear?: boolean
}

export class PromotionTakeQueryDTO extends PartialType(PickType(PromotionTake, ['userId', 'promotionId'])) {
  @ApiPropertyOptional()
  @Transform(({ value }) => unknownToBoolean(value))
  _clear?: boolean
}

export class PromotionPageQueryDTO extends IntersectionType(PromotionQueryDTO, PaginateOptionDTO) { }
export class PromotionCompletePageQueryDTO extends IntersectionType(PromotionCompleteQueryDTO, PaginateOptionDTO) { }
export class PromotionLogPageQueryDTO extends IntersectionType(PromotionLogQueryDTO, PaginateOptionDTO) { }
export class PromotionTakePageQueryDTO extends IntersectionType(PromotionTakeQueryDTO, PaginateOptionDTO) { }

export class OpenPromotionCompletePageQueryDTO extends PromotionCompletePageQueryDTO {
  @ApiProperty({
    description: '统一认证标识',
    required: true,
    type: String
  })
  openid?: string
}
export class PromotionListResult {
  @ApiProperty({
    description: '',
    type: [Promotion]
  })
  data: Promotion[]
}

export class PromotionPageResult extends PromotionListResult {
  @ApiProperty({
    description: '',
    type: () => PaginateResult<Promotion>
  })
  pagination: PaginateResult<Promotion>
}

export class CompletePromotionDTO {
  @ApiProperty({
    description: '用户id'
  })
  userId: number
  @ApiProperty({
    description: '活动id'
  })
  promotionId: number
  @ApiProperty({
    description: '备注'
  })
  remark?: string
}

export class SignPromotionDTO extends signData {
}

export class TakeTaskDTO {
  @ApiProperty({
    description: '任务Id'
  })
  promotionId: number
}

export class CyclonpixelCompletePromotionDTO extends OmitType(CompletePromotionDTO, ['userId']) { }
