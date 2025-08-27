/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { AccountLogTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Index, Model, ModelStatic, PrimaryKey, Table, Unique } from 'sequelize-typescript'

@Table
export class AccountLog extends Model {
  @ApiProperty({ description: '用户id' })
  @Column
  userId: number

  @ApiProperty({ description: '类型: ' + Object.keys(AccountLogTypes).join('/'), enum: AccountLogTypes })
  @Default(AccountLogTypes.Commission)
  @Column
  type: number

  @ApiProperty({ description: '金额' })
  @Default(0)
  @Column
  total: number

  @ApiProperty({ description: '订单id' })
  // @Unique
  @Index
  @Column
  orderId?: string

  @ApiProperty({ description: '种类' })
  // @Unique
  @Index
  @Column
  currency?: string

  @ApiProperty({ description: '是否已退款' })
  @Column
  hasPayback?: boolean

  @Column
  promotId?: number

  @ApiProperty({ description: '充值管理员id' })
  @Column
  adminId?: number
}

export type AccountLogModelType = typeof AccountLog

export type AccountLogType = Omit<AccountLog, keyof Model>
