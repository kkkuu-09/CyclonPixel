/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class Lnurl extends Model {
    @ApiProperty({ description: '任务名称' })
    @Default('')
    @Column
    name: string

    @ApiProperty({ description: '推广链接' })
    @Default('')
    @Column
    link: string

    @ApiProperty({ description: '积分' })
    @Default(0)
    @Column
    score: number

    @ApiProperty({ description: '条件' })
    @Default('')
    @Column
    condiiton: string

    @ApiProperty({ description: '最大完成次数' })
    @Default(0)
    @Column
    maxTimes: number

    @ApiProperty({ description: '类型' })
    @Default('')
    @Column
    type: string

    @ApiProperty({ description: '是否可用' })
    @Column({ defaultValue: true })
    isActive: boolean
}

export type LnurlModelType = typeof Lnurl

export type LnurlType = Omit<Lnurl, keyof Model>
