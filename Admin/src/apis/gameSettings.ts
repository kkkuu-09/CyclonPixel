/**
 * @file GameSettings
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { GameSettings, MarkedState } from '@/constants/gameSettings'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'
import { DefaultOptionType } from 'antd/es/select'

export const GAME_SETTINGS_API_PATH = '/Game'

export interface GetGameSettingsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getGameSettings(params: GetGameSettingsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<GameSettings>>(GAME_SETTINGS_API_PATH, { params })
    .then((response) => response.result)
}

export function createGameSettings(settings: GameSettings): Promise<any> {
  return nodepress
    .post<GameSettings>(`${GAME_SETTINGS_API_PATH}`, settings)
    .then((response) => response.result)
}

export function updateGameSettings(settings: GameSettings): Promise<any> {
  return nodepress
    .put<GameSettings>(`${GAME_SETTINGS_API_PATH}/${settings.id}`, settings)
    .then((response) => response.result)
}

export function deleteSetting(settings: GameSettings): Promise<any> {
  return nodepress
    .delete<GameSettings>(`${GAME_SETTINGS_API_PATH}/${settings.id}`)
    .then((response) => response.result)
}

export function deleteGameSettings(settingsIds: number[]) {
  return nodepress
    .delete(GAME_SETTINGS_API_PATH, { data: { ids: settingsIds } })
    .then((response) => response.result)
}
