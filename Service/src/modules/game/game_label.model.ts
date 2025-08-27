/**
 * @file Auth model
 * @module module/auth/model
 * @author Surmon <https://github.com/surmon-china>
 */

import { GameState, GameTypes } from '@app/constants/biz.constant'
import { ApiProperty } from '@nestjs/swagger'
import { Column, Model, Table, CreatedAt, UpdatedAt, Default } from 'sequelize-typescript'

@Table
export class GameLabel extends Model {

  /**
   * 游戏Id
   */
  @ApiProperty({ description: '游戏Id' })
  @Column
  gameId: number

  /**
  * 游戏Id
  */
  @ApiProperty({ description: '标签Id' })
  @Column
  tagId: number

  /**
   * 标签内游戏的显示顺序
   */
  @ApiProperty({ description: '标签内游戏的显示顺序', default: 0 })
  @Default(0)
  @Column
  displayOrder: number;

  // 设置主键约束
  static associate(models: any) {
    GameLabel.belongsTo(models.Game, {
      foreignKey: 'gameId',
      targetKey: 'id',
    });
    GameLabel.belongsTo(models.Tag, {
      foreignKey: 'tagId',
      targetKey: 'id',
    });
  }

}

export type GameLabelModelType = typeof GameLabel

export type GameLabelType = Omit<GameLabel, keyof Model>
