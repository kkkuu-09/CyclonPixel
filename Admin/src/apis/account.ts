/**
 * @file Account
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { Account, AccountLog, MarkedState } from '@/constants/account'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'

export const Acounnt_API_PATH = '/account'

export interface AccountChangeDTO {
  userId: number
  total: number
}

export interface GetAccountLogsParams extends GeneralPaginateQueryParams {
  userId?: string
  orderId?: string
  type?: number
  marked?: MarkedState
  sort?: SortTypeBase
}
export interface GetAccountsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export interface CheckAccountDTO {
  accountBalanceTotal: number
  accountLogBalanceTotal: number
  accountLogIncomeTotal: number
  accountLogOutcomeTotal: number
}

export function getAccounts(params: GetAccountsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Account>>(Acounnt_API_PATH, { params })
    .then((response) => response.result)
}
export function checkAccount() {
  return nodepress
    .get<CheckAccountDTO>(Acounnt_API_PATH + '/check')
    .then((response) => response.result)
}

export function getAccountLogs(params: GetAccountLogsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<AccountLog>>(Acounnt_API_PATH + '/log', { params })
    .then((response) => response.result)
}

export function createAccount(account: AccountLog): Promise<any> {
  return nodepress
    .post<Account>(`${Acounnt_API_PATH}`, account)
    .then((response) => response.result)
}

export function updateAccount(account: Account): Promise<any> {
  return nodepress
    .put<Account>(`${Acounnt_API_PATH}/${account.id}`, account)
    .then((response) => response.result)
}
export function rechargeAccount(account: AccountChangeDTO): Promise<any> {
  return nodepress
    .post<Account>(`${Acounnt_API_PATH}/admin/recharge`, account)
    .then((response) => response.result)
}

export function deleteAccount(account: Account): Promise<any> {
  return nodepress
    .delete<Account>(`${Acounnt_API_PATH}/${account.id}`)
    .then((response) => response.result)
}

export function deleteAccounts(accountIds: number[]) {
  return nodepress
    .delete(Acounnt_API_PATH, { data: { ids: accountIds } })
    .then((response) => response.result)
}
