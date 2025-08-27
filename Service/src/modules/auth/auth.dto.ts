/**
 * @file Auth DTO
 * @module module/auth/dto
 * @author Antorny <https://github.com/surmon-china>
 */

import { IsString, IsDefined, IsNotEmpty } from 'class-validator'
import { Admin } from './admin.model'
import { ApiProperty, OmitType } from '@nestjs/swagger'
import { User } from '../user/user.model'

export class AdminProfileDTO extends OmitType(Admin, ['password']) {
    permissions: string
}

export class AuthLoginDTO {
    @IsString({ message: 'username must be string type' })
    @IsNotEmpty({ message: '请输入用户名' })
    @IsDefined()
    username: string
    @IsString({ message: 'password must be string type' })
    @IsNotEmpty({ message: 'password?' })
    @IsDefined()
    password: string
}

export class UserAuthLoginDTO extends User {

    @ApiProperty({
        description: 'startapp'
    })
    startapp?: string
}

export class AdminUpdateDTO extends Admin {
    new_password?: string
}
