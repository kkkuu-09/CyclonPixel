/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'
import { number } from 'echarts'

export interface Promotion {
  id: number
  name: string

  link: string
  image: string
  logo: string

  score: number

  condiiton: string
  precondition: string
  maxTimes: number

  type: string

  isActive: boolean
  createdAt?: string
  updatedAt?: string
}

export interface PromotionLog {
  id: number
  userId: number

  promotionId: number

  commissionId: number

  score: number

  remark: string

  createdAt?: string
  updatedAt?: string
}

export interface PromotionTake {
  id: number
  userId: number
  promotionId: number
  takeTime?: string
  expireTime?: string
  status: number
}

export interface PromotionComplete {
  id: number
  userId: number
  promotionId: number
  times: number

  createdAt?: string
  updatedAt?: string
}

export enum MarkedState {
  No = 0,
  Yes = 1
}

export enum PromotionType {
  COMMONT = -1, // 通用
  REGISTER = 0, // 注册
  INVITE = 1, // 邀请
  TELEGRAM = 2, // 频道
  JOIN_GROUP = 3, // 加入群组
  OPEN_APP = 4, // 打开应用
  PLAY_GAME = 5, // 玩游戏
  ROBOT = 6, // 机器人
  TWITTER = 7, // X链接
  BROWSER = 8, // 内部链接
  OPEN_LINK = 99 // 外部链接 (默认值)
}

export const PromotionTypes = {
  [PromotionType.COMMONT]: '通用',
  [PromotionType.REGISTER]: '注册',
  [PromotionType.INVITE]: '邀请',
  [PromotionType.TELEGRAM]: '频道',
  [PromotionType.JOIN_GROUP]: '加入群组',
  [PromotionType.OPEN_APP]: '打开应用',
  [PromotionType.PLAY_GAME]: '玩游戏',
  [PromotionType.ROBOT]: '机器人',
  [PromotionType.TWITTER]: 'X链接',
  [PromotionType.BROWSER]: '跳转链接',
  [PromotionType.OPEN_LINK]: '快速链接'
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
