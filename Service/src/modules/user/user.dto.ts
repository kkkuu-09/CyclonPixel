import { UserType } from './user.model'
/**
 * @file User dto
 * @module module/User/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { PaginateOptionDTO } from '@app/models/paginate.model'
import { ApiProperty, ApiPropertyOptional, IntersectionType, PartialType, PickType } from '@nestjs/swagger'
import { User } from './user.model'
import { PaginateResult } from '@app/utils/paginate'
import { Transform } from 'class-transformer'
import { unknownToBoolean } from '@app/transformers/value.transformer'

export class UserDTO extends User { }
export class UserQueryDTO extends PartialType(PickType(User, ['username'])) {
    @ApiPropertyOptional()
    @Transform(({ value }) => unknownToBoolean(value))
    isActive?: boolean
}

export class BindInviterDTO {
    @ApiProperty({
        description: '邀请者OpenId'
    })
    inviterId: string
}
export class UserPageQueryDTO extends IntersectionType(UserQueryDTO, PaginateOptionDTO) { }

export class UserListResult {
    @ApiProperty({
        description: '',
        type: [User]
    })
    data: User[]
}

export class UserPageResult extends UserListResult {
    @ApiProperty({
        description: '',
        type: () => PaginateResult<User>
    })
    pagination: PaginateResult<User>
}

export class ChangeOrSetPasswordDTO {
    @ApiProperty({
        description: '新密码'
    })
    password: string
    @ApiProperty({
        description: '旧密码'
    })
    oldPassword: string
}
