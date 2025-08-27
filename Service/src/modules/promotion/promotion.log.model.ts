/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { PromotionTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class PromotionLog extends Model {
  @ApiProperty({ description: '用户id' })
  @Column
  userId: number

  @ApiProperty({ description: '推广任务id' })
  @Column
  promotionId: number

  @ApiProperty({ description: '类型: ' + Object.keys(PromotionTypes).join('/'), enum: PromotionTypes })
  @Default(PromotionTypes.BrowseWeb)
  @Column
  promotionType: number

  @ApiProperty({ description: '充值记录id' })
  @Column
  commissionId: number

  @ApiProperty({ description: '佣金' })
  @Column
  score: number

  @ApiProperty({ description: '积分种类' })
  @Default('')
  @Column
  currency: string

  @ApiProperty({ description: '积分种类' })
  @Default(0)
  @Column
  currencyId: number

  @ApiProperty({ description: '奖励经验' })
  @Default(0)
  @Column
  experience: number

  @ApiProperty({ description: '备注' })
  @Default('')
  @Column
  remark: string
}

export type PromotionLogModelType = typeof PromotionLog

export type PromotionLogType = Omit<PromotionLog, keyof Model>
