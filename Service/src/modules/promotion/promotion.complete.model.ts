/**
 * @file Auth model
 * @module module/auth/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Index, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class PromotionComplete extends Model {
  @ApiProperty({ description: '用户名称' })
  @Index
  @Column
  userId: number

  @ApiProperty({ description: '推广任务id' })
  @Column
  promotionId: number

  @ApiProperty({ description: '完成次数' })
  @Default(0)
  @Column
  times: number
}

export type PromotionCompleteModelType = typeof PromotionComplete

export type PromotionCompleteType = Omit<PromotionComplete, keyof Model>
