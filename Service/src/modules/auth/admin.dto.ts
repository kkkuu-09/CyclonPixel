/**
 * @file Admin dto
 * @module module/Admin/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { Admin } from './admin.model'
import { PaginateResult } from '@app/utils/paginate'
import { Transform } from 'class-transformer'
import { unknownToBoolean } from '@app/transformers/value.transformer'

export class AdminDTO extends Admin { }
export class AdminQueryDTO extends PartialType(PickType(Admin, ['name'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
}

export class AdminPageQueryDTO extends IntersectionType(AdminQueryDTO, PaginateOptionDTO) { }

export class AdminListResult {
    @ApiProperty({
        description: '',
        type: [Admin]
    })
    data: Admin[]
}

export class AdminPageResult extends AdminListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<Admin>
    })
    pagination: PaginateResult<Admin>
}
