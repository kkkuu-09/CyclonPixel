/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class AdminRole extends Model {
    @ApiProperty({ description: '角色名称' })
    @Default('')
    @Column
    name: string

    @ApiProperty({ description: '权限' })
    @Default('')
    @Column
    permissions: string

    // @Default('')
    // @Column
    // avatar: strings

    @ApiProperty({ description: '是否可用' })
    @Column({ defaultValue: true })
    isActive: boolean
}

export type AdminRoleModelType = typeof AdminRole

export type AdminRoleType = Omit<AdminRole, keyof Model>
