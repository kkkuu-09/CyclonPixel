/* eslint-disable prettier/prettier */
/**
 * @file SignIn model
 * @module module/signin/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { DefaultTypes, SignInTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class SignIn extends Model {
    @ApiProperty({ description: '签到月份' })
    @Default(0)
    @Column
    month: number

    @ApiProperty({ description: '签到年份' })
    @Default(0)
    @Column
    year: number

    @ApiProperty({ description: '签到日期' })
    @Default('')
    @Column
    date: string

    @ApiProperty({ description: '连续第几天签到' })
    @Default(1)
    @Column
    continue: number

    //签到人
    @ApiProperty({ description: '签到人' })
    @Default(0)
    @Column
    user?: number

    //指向的活动
    @ApiProperty({ description: '指向的活动' })
    @Default(0)
    @Column
    promotion?: number

    //备注
    @ApiProperty({ description: '备注' })
    @Default('')
    @Column
    remark?: string

    //签到类型
    @ApiProperty({ description: '签到类型' })
    @Default(SignInTypes.SignIn)
    @Column
    type?: number
}

export type SignInModelType = typeof SignIn

export type SignInType = Omit<SignIn, keyof Model>
