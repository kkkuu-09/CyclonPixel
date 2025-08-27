/**
 * @file Lng dto
 * @module module/Lng/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, IntersectionType, PartialType } from '@nestjs/swagger'
import { Lng } from './lng.model'
import { PaginateResult } from '@app/utils/paginate'

export class LngDTO extends Lng { }
export class LngQueryDTO extends PartialType(Lng) { }

export class LngPageQueryDTO extends IntersectionType(LngQueryDTO, PaginateOptionDTO) { }

export class LngListResult {
    @ApiProperty({
        description: '',
        type: [Lng]
    })
    data: Lng[]
}

export class LngPageResult extends LngListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Lng>
    })
    pagination: PaginateResult<Lng>
}

export class CompleteLngDTO {
    @ApiProperty({
        description: '用户id'
    })
    userId: number
    @ApiProperty({
        description: '活动id'
    })
    lngId: number
    @ApiProperty({
        description: '备注'
    })
    remark?: string
}
