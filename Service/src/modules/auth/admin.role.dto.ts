/**
 * @file AdminRole dto
 * @module module/AdminRole/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { AdminRole } from './admin.role.model'
import { PaginateResult } from '@app/utils/paginate'
import { Transform } from 'class-transformer'
import { unknownToBoolean } from '@app/transformers/value.transformer'

export class AdminRoleDTO extends AdminRole { }
export class AdminRoleQueryDTO extends PartialType(PickType(AdminRole, ['name'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
}

export class AdminRolePageQueryDTO extends IntersectionType(AdminRoleQueryDTO, PaginateOptionDTO) { }

export class AdminRoleListResult {
    @ApiProperty({
        description: '',
        type: [AdminRole]
    })
    data: AdminRole[]
}

export class AdminRolePageResult extends AdminRoleListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<AdminRole>
    })
    pagination: PaginateResult<AdminRole>
}
