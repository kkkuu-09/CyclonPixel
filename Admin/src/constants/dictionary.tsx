/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'
import { number } from 'echarts'

export interface Dictionary {
  id?: number
  key: string
  type: DictionaryType
  value: string
  relevanceId?: number
  default?: boolean
  updatedAt?: string
  createdAt?: string
}

export enum MarkedState {
  No = 0,
  Yes = 1
}
export enum DictionaryType {
  STRING = 1, // 文本
  JSON = 2 // JSON
}

export const DictionaryTypeLabels = {
  [DictionaryType.STRING]: '文本',
  [DictionaryType.JSON]: 'JSON'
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
