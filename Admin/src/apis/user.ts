/**
 * @file User
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { User, MarkedState, UserTree } from '@/constants/user'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'

export const ADMIN_ROLE_API_PATH = '/user'

export interface GetUsersParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getUsers(params: GetUsersParams = {}) {
  return nodepress
    .get<ResponsePaginationData<User>>(ADMIN_ROLE_API_PATH, { params })
    .then((response) => response.result)
}

export function getInviteTree(userId: number) {
  return nodepress
    .get<UserTree>(ADMIN_ROLE_API_PATH + `/inviteTree/${userId}`)
    .then((response) => response.result)
}

export function createUser(user: User): Promise<any> {
  return nodepress.post<User>(`${ADMIN_ROLE_API_PATH}`, user).then((response) => response.result)
}

export function updateUser(user: User): Promise<any> {
  return nodepress
    .put<User>(`${ADMIN_ROLE_API_PATH}/${user.id}`, user)
    .then((response) => response.result)
}

export function deleteUser(user: User): Promise<any> {
  return nodepress
    .delete<User>(`${ADMIN_ROLE_API_PATH}/${user.id}`)
    .then((response) => response.result)
}

export function deleteUsers(userIds: number[]) {
  return nodepress
    .delete(ADMIN_ROLE_API_PATH, { data: { ids: userIds } })
    .then((response) => response.result)
}
