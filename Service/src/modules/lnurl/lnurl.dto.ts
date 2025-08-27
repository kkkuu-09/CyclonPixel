/**
 * @file Lnurl dto
 * @module module/Lnurl/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, IntersectionType, PartialType } from '@nestjs/swagger'
import { Lnurl } from './lnurl.model'
import { PaginateResult } from '@app/utils/paginate'

export class LnurlDTO extends Lnurl { }
export class LnurlQueryDTO extends PartialType(Lnurl) { }

export class LnurlPageQueryDTO extends IntersectionType(LnurlQueryDTO, PaginateOptionDTO) { }

export class LnurlListResult {
    @ApiProperty({
        description: '',
        type: [Lnurl]
    })
    data: Lnurl[]
}

export class LnurlPageResult extends LnurlListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Lnurl>
    })
    pagination: PaginateResult<Lnurl>
}

export class CompleteLnurlDTO {
    @ApiProperty({
        description: '用户id'
    })
    userId: number
    @ApiProperty({
        description: '活动id'
    })
    lnurlId: number
    @ApiProperty({
        description: '备注'
    })
    remark?: string
}

export class PayLnurlDTO {
    @ApiProperty({
        description: '票据'
    })
    invoice: string
}