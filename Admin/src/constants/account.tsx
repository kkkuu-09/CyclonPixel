/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'
import { number } from 'echarts'

export interface Account {
  id: number
  userId: number
  balance: number
  freeze: number
  isActive: boolean
  createdAt?: string
  updatedAt?: string
}

export interface AccountLog {
  id: number
  userId: number
  type: number
  total: number
  orderId?: string
  promptId?: number

  isActive?: boolean
  createdAt?: string
  updatedAt?: string
}

export enum MarkedState {
  No = 0,
  Yes = 1
}

export const YNStates = {
  否: false,
  是: true
}

export enum AccountLogType {
  Recharge = 0, // 充值
  Withdraw = 1, // 提现
  Charge = 2, // 消费
  Refund = 3, // 偿还
  Commission = 4, // 佣金积分
  PayBack = 5 // 退款
}

export const accountLogTypes = {
  [AccountLogType.Recharge]: '充值',
  [AccountLogType.Withdraw]: '提现',
  [AccountLogType.Charge]: '消费',
  [AccountLogType.Refund]: '偿还',
  [AccountLogType.Commission]: '佣金积分',
  [AccountLogType.PayBack]: '退款'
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
