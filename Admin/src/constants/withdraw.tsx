/**
 * @file Feedback constant
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import * as Icons from '@ant-design/icons'
import { number } from 'echarts'

export interface Withdraw {
  id?: number
  currency: string
  currencyId: number
  network: string
  pair: string
  rate: number
  remark: string
  auditRemark: string
  auditTime: string
  status: AuditState
  default?: boolean
  updatedAt?: string
  createdAt?: string
}

export enum AuditState {
  Apply = 0,
  Pass = 1,
  Reject = 3
}

export const AuditStates = [
  {
    number: AuditState.Apply,
    boolean: false,
    name: '审核中',
    icon: <Icons.StarOutlined />
  },
  {
    number: AuditState.Pass,
    boolean: true,
    name: '已通过',
    icon: <Icons.StarFilled style={{ color: '#fadb14' }} />
  },
  {
    number: AuditState.Reject,
    boolean: true,
    name: '已拒绝',
    icon: <Icons.StarFilled style={{ color: '#fadb14' }} />
  }
]

const AuditStateMap = new Map(AuditStates.map((item) => [item.number, item]))

export const getAuditStatusByNumber = (number: number) => {
  return AuditStateMap.get(number)!
}

// export const getMarkedByBoolean = (boolean: boolean) => {
//   return AuditStateMap.get(boolean ? AuditState.Yes : AuditState.No)!
// }
