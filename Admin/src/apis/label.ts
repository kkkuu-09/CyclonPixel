/**
 * @file Label
 * @author Surmon <https://github.com/surmon-china>
 */

import {
  ResponsePaginationData,
  GeneralPaginateQueryParams,
  ResponseData
} from '@/constants/nodepress'
import { Label, MarkedState } from '@/constants/label'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'
import { DefaultOptionType } from 'antd/es/select'

export const GAME_SETTINGS_API_PATH = '/Label'

export interface GetLabelParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getLabel(params: GetLabelParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Label>>(GAME_SETTINGS_API_PATH, { params })
    .then((response) => response.result)
}
export function getAllLabel(params: GetLabelParams = {}) {
  return nodepress
    .get<any>(GAME_SETTINGS_API_PATH + '/all', { params })
    .then((response) => response.result.data as Label[])
}

export function createLabel(settings: Label): Promise<any> {
  return nodepress
    .post<Label>(`${GAME_SETTINGS_API_PATH}`, settings)
    .then((response) => response.result)
}

export function updateLabel(settings: Label): Promise<any> {
  settings.LabelId = settings.id
  return nodepress
    .put<Label>(`${GAME_SETTINGS_API_PATH}/update?id=${settings.id}`, settings)
    .then((response) => response.result)
}

export function deleteSetting(settings: Label): Promise<any> {
  return nodepress
    .delete<Label>(`${GAME_SETTINGS_API_PATH}/${settings.id}`)
    .then((response) => response.result)
}

export function deleteLabel(settingsIds: number[]) {
  return nodepress
    .delete(GAME_SETTINGS_API_PATH, { data: { ids: settingsIds } })
    .then((response) => response.result)
}

export function getLabelGames(params: { labelId: number } | GeneralPaginateQueryParams = {}) {
  return nodepress
    .get<Label[]>(GAME_SETTINGS_API_PATH + '/groupSearchGameByLabel', { params })
    .then((response) => response.result)
}

export function updateLabelGame(settings: Label): Promise<any> {
  return nodepress
    .put<Label>(`${GAME_SETTINGS_API_PATH}/modifyGameLabel`, settings)
    .then((response) => response.result)
}
