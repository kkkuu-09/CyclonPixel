/**
 * @file Settings
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { Settings, MarkedState } from '@/constants/settings'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'
import { DefaultOptionType } from 'antd/es/select'

export const DICTIONARY_API_PATH = '/system'

export interface GetSettingsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getSettings(params: GetSettingsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Settings>>(DICTIONARY_API_PATH, { params })
    .then((response) => response.result)
}

export function getSetting<T extends Record<string, any>>(key: string) {
  return nodepress
    .get<T>(DICTIONARY_API_PATH + `/value/${key}`)
    .then((response) => response.result)
}

export function setSetting<T extends Record<string, any>>(key: string, payload: Settings) {
  return nodepress
    .post<T>(DICTIONARY_API_PATH + `/set/${key}`, payload)
    .then((response) => response.result)
}
export function getDictOptions(key: string) {
  return nodepress
    .get<DefaultOptionType[]>(DICTIONARY_API_PATH + `/value/${key}`)
    .then((response) => response.result)
}

export function createSettings(settings: Settings): Promise<any> {
  return nodepress
    .post<Settings>(`${DICTIONARY_API_PATH}`, settings)
    .then((response) => response.result)
}

export function updateSettings(settings: Settings): Promise<any> {
  return nodepress
    .put<Settings>(`${DICTIONARY_API_PATH}/${settings.id}`, settings)
    .then((response) => response.result)
}

export function deleteSetting(deleteId: number): Promise<any> {
  return nodepress
    .delete<Settings>(DICTIONARY_API_PATH, { params: { systemId: deleteId } })
    .then((response) => response.result)
}

export function deleteSettings(settingsIds: number[]) {
  return nodepress
    .delete(DICTIONARY_API_PATH, { data: { ids: settingsIds } })
    .then((response) => response.result)
}
