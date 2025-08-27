/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'
import { number } from 'echarts'

export type Settings = {
  id?: number
  key: string
  type: SettingsType
  value: string
  tagId: string
  relevanceId?: number
  default?: boolean
  updatedAt?: string
  createdAt?: string
} & Record<any, any>

export enum MarkedState {
  No = 0,
  Yes = 1
}
export enum SettingsType {
  // STRING = 1, // 文本
  // JSON = 2 // JSON
  //系统设置
  System = 1,
  //海报
  Banner = 2,
  //广告
  Advert = 3,
  //金刚区
  Kuang = 4,
  //菜单
  Menu = 5,
  //链接
  Link = 6,
  //二维码
  Qrcode = 7
}

export const SettingsTypeLabels = {
  [SettingsType.System]: '系统设置',
  [SettingsType.Banner]: '海报',
  [SettingsType.Advert]: '广告',
  [SettingsType.Kuang]: '金刚区',
  [SettingsType.Menu]: '菜单',
  [SettingsType.Link]: '链接',
  [SettingsType.Qrcode]: '二维码'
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
