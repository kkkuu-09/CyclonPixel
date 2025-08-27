/**
 * @file Dictionary
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { Dictionary, MarkedState } from '@/constants/dictionary'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'
import { DefaultOptionType } from 'antd/es/select'

export const DICTIONARY_API_PATH = '/dictionary'

export interface GetDictionarysParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getDictionarys(params: GetDictionarysParams = {}) {
  return nodepress
    .get<ResponsePaginationData<Dictionary>>(DICTIONARY_API_PATH, { params })
    .then((response) => response.result)
}

export function getSetting<T extends Record<string, any>>(key: string) {
  return nodepress
    .get<T>(DICTIONARY_API_PATH + `/value/${key}`)
    .then((response) => response.result)
}

export function setSetting<T extends Record<string, any>>(key: string, payload: Dictionary) {
  return nodepress
    .post<T>(DICTIONARY_API_PATH + `/set/${key}`, payload)
    .then((response) => response.result)
}
export function getDictOptions(key: string) {
  return nodepress
    .get<DefaultOptionType[]>(DICTIONARY_API_PATH + `/value/${key}`)
    .then((response) => response.result)
}

export function createDictionary(dictionary: Dictionary): Promise<any> {
  return nodepress
    .post<Dictionary>(`${DICTIONARY_API_PATH}`, dictionary)
    .then((response) => response.result)
}

export function updateDictionary(dictionary: Dictionary): Promise<any> {
  return nodepress
    .put<Dictionary>(`${DICTIONARY_API_PATH}/${dictionary.id}`, dictionary)
    .then((response) => response.result)
}

export function deleteDictionary(dictionary: Dictionary): Promise<any> {
  return nodepress
    .delete<Dictionary>(`${DICTIONARY_API_PATH}/${dictionary.id}`)
    .then((response) => response.result)
}

export function deleteDictionarys(dictionaryIds: number[]) {
  return nodepress
    .delete(DICTIONARY_API_PATH, { data: { ids: dictionaryIds } })
    .then((response) => response.result)
}
