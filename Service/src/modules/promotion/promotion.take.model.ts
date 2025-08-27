/**
 * @file Auth model
 * @module module/promotiontake/model
 * @author Antorny <https://github.com/surmon-china>
 */

import { PromotionTakeStatus } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Comment, Default, Model, ModelStatic, PrimaryKey, Table } from 'sequelize-typescript'

@Table
export class PromotionTake extends Model {
  @ApiProperty({ description: '用户id' })
  @Column
  userId: number

  @ApiProperty({ description: '推广任务id' })
  @Column
  promotionId: number

  // 接取时间
  @ApiProperty({ description: '接取时间' })
  @Column
  takeTime: Date

  //状态
  @ApiProperty({ description: '状态: ' + Object.keys(PromotionTakeStatus).join('/'), enum: PromotionTakeStatus })
  @Default(PromotionTakeStatus.Claimed) //未领取
  @Column
  status: PromotionTakeStatus

  //过期时间
  @ApiProperty({ description: '过期时间' })
  @Column
  expireTime: Date

}

export type PromotionTakeModelType = typeof PromotionTake

export type PromotionTakeType = Omit<PromotionTake, keyof Model>
