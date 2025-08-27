/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'

export interface Label {
  id: number
  LabelName: string
  state: number
  sort: number
  isShow: boolean
  description: string
  updatedAt?: string
  createdAt?: string
  LabelId?: number
}

export enum MarkedState {
  No = 0,
  Yes = 1
}
export enum LabelState {
  //启用
  Enable = 1,
  //禁用
  Disable = 2
}
export const LabelStateLabels = {
  [LabelState.Enable]: '启用',
  [LabelState.Disable]: '禁用'
}

export enum LabelType {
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

export const LabelTypeLabels = {
  [LabelType.System]: '系统设置',
  [LabelType.Banner]: '海报',
  [LabelType.Advert]: '广告',
  [LabelType.Kuang]: '金刚区',
  [LabelType.Menu]: '菜单',
  [LabelType.Link]: '链接',
  [LabelType.Qrcode]: '二维码'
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
