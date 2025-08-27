import { AUTH } from './../../app.config'
/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { ApiProperty } from '@nestjs/swagger'
import { STRING } from 'sequelize'
import { Column, Comment, Default, Length, Model, ModelStatic, PrimaryKey, Table, Unique } from 'sequelize-typescript'


export enum ADMIN_SP_ROLE_ID {
    ADMIN = -1
}
@Table
export class Admin extends Model {
    @Default('')
    @Column
    name: string

    @ApiProperty({
        description: '用户名'
    })
    @Column({ type: STRING(50) })
    username: string

    @Default('')
    @Column
    slogan: string

    @ApiProperty({
        description: '角色'
    })
    @Column
    roleId: number

    @Default('')
    @Column
    avatar: string

    @ApiProperty({
        description: '密码'
    })
    @Default('')
    @Column
    password?: string
}

export type AdminModelType = typeof Admin

export type AdminType = Omit<Admin, keyof Model>

export const DEFAULT_ADMIN_PROFILE = Object.freeze<AdminType>({
    roleId: ADMIN_SP_ROLE_ID.ADMIN,
    username: 'admin',
    name: 'admin',
    slogan: '',
    avatar: '',
    password: AUTH.defaultPassword
})
