/**
 * @file Withdraw
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { Withdraw, MarkedState } from '@/constants/withdraw'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'
import { DefaultOptionType } from 'antd/es/select'

export const WITHDRAW_API_PATH = '/withdraw'

export interface GetWithdrawsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getWithdraws(params: GetWithdrawsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Withdraw>>(WITHDRAW_API_PATH, { params })
    .then((response) => response.result)
}

export function createWithdraw(withdraw: Withdraw): Promise<any> {
  return nodepress
    .post<Withdraw>(`${WITHDRAW_API_PATH}`, withdraw)
    .then((response) => response.result)
}

export function auditWithdraw(withdraw: Partial<Withdraw>): Promise<any> {
  return nodepress
    .put<Withdraw>(`${WITHDRAW_API_PATH}/audit`, withdraw)
    .then((response) => response.result)
}
export function updateWithdraw(withdraw: Withdraw): Promise<any> {
  return nodepress
    .put<Withdraw>(`${WITHDRAW_API_PATH}/${withdraw.id}`, withdraw)
    .then((response) => response.result)
}

export function deleteWithdraw(withdraw: Withdraw): Promise<any> {
  return nodepress
    .delete<Withdraw>(`${WITHDRAW_API_PATH}/${withdraw.id}`)
    .then((response) => response.result)
}

export function deleteWithdraws(withdrawIds: number[]) {
  return nodepress
    .delete(WITHDRAW_API_PATH, { data: { ids: withdrawIds } })
    .then((response) => response.result)
}
