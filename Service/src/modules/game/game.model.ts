/**
 * @file Auth model
 * @module module/auth/model
 * @author Surmon <https://github.com/surmon-china>
 */

import { GameState, GameTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Model, Table, CreatedAt, UpdatedAt, Default } from 'sequelize-typescript'

@Table
export class Game extends Model {

  /**
   * 游戏图标，通常为图标文件的链接
   */
  @ApiProperty({ description: '游戏图标链接' })
  @Column
  icon: string

  /**
   * 游戏名称
   */
  @ApiProperty({ description: '游戏名称' })
  @Column
  gameName: string

  // /**
  //  * 游戏标签，用数组存储多个标签
  //  */
  // @ApiProperty({ description: '游戏标签，多个标签用数组存储', type: [String] })
  // @Column({ type: 'json' })
  // gameTags: string[]

  @ApiProperty({ description: 'game设置状态' })
  @Default(GameState.Normal)
  @Column
  state: GameState

  @ApiProperty({ description: 'game设置描述' })
  @Column
  description?: string

  //type
  @ApiProperty({ description: 'game设置类型' })
  @Default(GameTypes.TgGame)
  @Column
  type: GameTypes

  // //sort
  // @ApiProperty({ description: 'game设置排序' })
  // @Default(1)
  // @Column
  // sort: number

  //link
  @ApiProperty({ description: 'game设置链接' })
  @Column
  link?: string

}

export type GameModelType = typeof Game

export type GameType = Omit<Game, keyof Model>
