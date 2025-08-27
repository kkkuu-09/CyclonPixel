/**
 * @file Dictionary dto
 * @module module/Dictionary/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { Dictionary } from './dictionary.model'
import { PaginateResult } from '@app/utils/paginate'

export class DictionaryDTO extends PartialType(Dictionary) { }
export class DictionaryQueryDTO extends PartialType(PickType(Dictionary, ['key', 'relevanceId'])) { }
export class DictionaryPageQueryDTO extends IntersectionType(DictionaryQueryDTO, PaginateOptionDTO) { }

export class DictionaryListResult {
    @ApiProperty({
        description: '',
        type: [Dictionary]
    })
    data: Dictionary[]
}

export class DictionaryPageResult extends DictionaryListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Dictionary>
    })
    pagination: PaginateResult<Dictionary>
}
