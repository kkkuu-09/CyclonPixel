import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty } from 'class-validator'
import { TEXT } from 'sequelize'
import { AutoIncrement, Column, Comment, Default, Index, Model, PrimaryKey, Table } from 'sequelize-typescript'

export enum DictType {
  STRING = 1,
  JSON = 2
}

@Table
export class Dictionary extends Model {
  @PrimaryKey
  @AutoIncrement
  // @Default(undefined)
  @Column
  id: number

  @ApiProperty({ description: '字典名称' })
  @PrimaryKey
  @Column
  key: string

  @ApiProperty({ description: '备注' })
  @Default('')
  @Column
  remark: string

  //relevance
  @ApiProperty({ description: '关联id' })
  @Default(0)
  @Column
  relevanceId: number

  @ApiProperty({ description: '类型 string/json', enum: DictType })
  @Default(DictType.STRING)
  @Column
  type: number

  @ApiProperty({ description: '配置值' })
  @Column({
    type: TEXT('long')
  })
  value: string

  //排序优先级
  @ApiProperty({ description: '排序优先级' })
  @Default(0)
  @Column
  sort: number

  //是否默认
  @ApiProperty({ description: '是否默认' })
  @Default(false)
  @Column
  default: boolean

  @ApiProperty({ description: '是否启用' })
  @Default(true)
  @Column
  enable: boolean
}

export type DictionaryModelType = typeof Dictionary

export type DictionaryType = Omit<Dictionary, keyof Model>
