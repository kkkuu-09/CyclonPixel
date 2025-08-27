/**
 * @file Auth model
 * @module module/auth/model
 * @author Surmon <https://github.com/surmon-china>
 */

import { SystemState, SystemTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Model, Table, CreatedAt, UpdatedAt, Default } from 'sequelize-typescript'

@Table
export class System extends Model {
  @ApiProperty({ description: '系统设置键' })
  @Column
  key: string

  @ApiProperty({ description: '系统设置值' })
  @Column
  value: string

  @ApiProperty({ description: '系统设置状态' })
  @Default(SystemState.Enable)
  @Column
  state: SystemState

  @ApiProperty({ description: '系统设置描述' })
  @Column
  description?: string

  //type
  @ApiProperty({ description: '系统设置类型' })
  @Default(SystemTypes.System)
  @Column
  type: SystemTypes

  //sort
  @ApiProperty({ description: '系统设置排序' })
  @Default(1)
  @Column
  sort: number

  //page
  @ApiProperty({ description: '系统设置页面' })
  @Column
  page: string

  //link
  @ApiProperty({ description: '系统设置链接' })
  @Column
  link?: string

}

export type SystemModelType = typeof System

export type SystemType = Omit<System, keyof Model>
