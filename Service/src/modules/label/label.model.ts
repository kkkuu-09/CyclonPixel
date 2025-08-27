/**
 * @file Auth model
 * @module module/auth/model
 * @author Surmon <https://github.com/surmon-china>
 */

import { LabelState } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Model, Table, CreatedAt, UpdatedAt, Default } from 'sequelize-typescript'

@Table
export class Label extends Model {

  /**
   * 名称
   */
  @ApiProperty({ description: '游戏标签标签名称' })
  @Column
  LabelName: string

  @ApiProperty({ description: 'Label设置状态' })
  @Default(LabelState.Enable)
  @Column
  state: LabelState

  @ApiProperty({ description: 'Label设置描述' })
  @Column
  description?: string


  @ApiProperty({ description: 'Label设置排序' })
  @Default(1)
  @Column
  sort: number

  @ApiProperty({ description: '是否在主页显示' })
  @Default(true)
  @Column
  isShow: boolean

}

export type LabelModelType = typeof Label

export type LabelType = Omit<Label, keyof Model>
