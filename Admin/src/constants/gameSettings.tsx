/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'

export interface GameSettings {
  id?: number
  icon: string
  gameName: string
  state: number
  description: string
  type: number
  link: string
  updatedAt?: string
  createdAt?: string
}

export enum MarkedState {
  No = 0,
  Yes = 1
}
export enum GameState {
  //正常
  Normal = 1,
  //禁用
  Disable = 2,
  //删除
  Deleted = 3
}

export enum GameSettingTypes {
  //常规游戏
  NormalGame = 0,
  //竞技游戏
  CompetitionGame = 1,
  //外部游戏
  ExternalGame = 2
}

export const GameSettingTypeLabels = {
  [GameSettingTypes.NormalGame]: '常规游戏',
  [GameSettingTypes.CompetitionGame]: '竞技游戏',
  [GameSettingTypes.ExternalGame]: '外部游戏'
}

export const GameStateLabels = {
  //正常
  [GameState.Normal]: '正常',
  //禁用
  [GameState.Disable]: '禁用',
  //删除
  [GameState.Deleted]: '删除'
}
export const markedStates = [
  {
    number: MarkedState.No,
    boolean: false,
    name: '未标记',
    icon: <Icons.StarOutlined />
  },
  {
    number: MarkedState.Yes,
    boolean: true,
    name: '已标记',
    icon: <Icons.StarFilled style={{ color: '#fadb14' }} />
  }
]

const markedStateMap = new Map(markedStates.map((item) => [item.number, item]))

export const getMarkedByNumber = (number: number) => {
  return markedStateMap.get(number)!
}

export const getMarkedByBoolean = (boolean: boolean) => {
  return markedStateMap.get(boolean ? MarkedState.Yes : MarkedState.No)!
}
