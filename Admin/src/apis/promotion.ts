/**
 * @file Promotion
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import {
  Promotion,
  PromotionLog,
  MarkedState,
  PromotionComplete,
  PromotionTake
} from '@/constants/promotion'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'

export const ADMIN_ROLE_API_PATH = '/promotion'

export interface GetPromotionLogsParams extends GeneralPaginateQueryParams {
  userId?: number
  promotionId?: number
  sort?: SortTypeBase
}

export interface GetPromotionTakesParams extends GeneralPaginateQueryParams {
  userId?: number
  promotionId?: number
}
export interface GetPromotionCompletesParams extends GeneralPaginateQueryParams {
  userId?: number
  promotionId?: number
  sort?: SortTypeBase
}
export interface GetPromotionsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  sort?: SortTypeBase
}

export function getPromotions(params: GetPromotionsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Promotion>>(ADMIN_ROLE_API_PATH, { params })
    .then((response) => response.result)
}

export function getPromotionLogs(params: GetPromotionLogsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<PromotionLog>>(ADMIN_ROLE_API_PATH + '/log', { params })
    .then((response) => response.result)
}

export function getPromotionTakes(params: GetPromotionTakesParams = {}) {
  return nodepress
    .get<ResponsePaginationData<PromotionTake>>(ADMIN_ROLE_API_PATH + '/take', { params })
    .then((response) => response.result)
}
export function getPromotionCompletes(params: GetPromotionCompletesParams = {}) {
  return nodepress
    .get<ResponsePaginationData<PromotionComplete>>(ADMIN_ROLE_API_PATH + '/complete', { params })
    .then((response) => response.result)
}

export function createPromotion(promotion: Promotion): Promise<any> {
  return nodepress
    .post<Promotion>(`${ADMIN_ROLE_API_PATH}`, promotion)
    .then((response) => response.result)
}

export function updatePromotion(promotion: Promotion): Promise<any> {
  return nodepress
    .put<Promotion>(`${ADMIN_ROLE_API_PATH}/${promotion.id}`, promotion)
    .then((response) => response.result)
}

export function deletePromotion(promotion: Promotion): Promise<any> {
  return nodepress
    .delete<Promotion>(`${ADMIN_ROLE_API_PATH}/${promotion.id}`)
    .then((response) => response.result)
}

export function deletePromotions(promotionIds: number[]) {
  return nodepress
    .delete(ADMIN_ROLE_API_PATH, { data: { ids: promotionIds } })
    .then((response) => response.result)
}
