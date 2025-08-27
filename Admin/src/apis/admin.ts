/**
 * @file Admin profile
 * @author Surmon <https://github.com/surmon-china>
 */

import { Base64 } from 'js-base64'
import { AdminProfile } from '@/constants/admin'
import nodepress from '@/services/nodepress'
import { GeneralPaginateQueryParams, ResponsePaginationData } from '@/constants/nodepress'
import { SortTypeBase } from '@/constants/sort'

export const AUTH_API_PATH = '/auth/admin'
export const ADMIN_API_PATH = '/admin'

export interface GetAdminsParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  sort?: SortTypeBase
}

/** 获取管理员资料 */
export function getAdminProfile() {
  return nodepress.get<AdminProfile>(AUTH_API_PATH).then((response) => response.result)
}

/** 更新管理员资料（包括平台密码） */
export function updateAdminProfile(profile: AdminProfile) {
  const payload = {
    ...profile,
    password: profile.password ? Base64.encode(profile.password) : '',
    new_password: profile.new_password ? Base64.encode(profile.new_password) : ''
  }
  return nodepress.put<AdminProfile>(AUTH_API_PATH, payload).then((response) => response.result)
}

export function getAdmins(params: GetAdminsParams = {}) {
  return nodepress
    .get<ResponsePaginationData<AdminProfile>>(ADMIN_API_PATH, { params })
    .then((response) => response.result)
}

export function createAdmin(profile: AdminProfile): Promise<any> {
  const payload = {
    ...profile,
    password: profile.password ? Base64.encode(profile.password) : ''
  }
  return nodepress
    .post<AdminProfile>(`${ADMIN_API_PATH}`, payload)
    .then((response) => response.result)
}

export function updateAdmin(user: AdminProfile): Promise<any> {
  return nodepress
    .put<AdminProfile>(`${ADMIN_API_PATH}/${user.id}`, user)
    .then((response) => response.result)
}

export function deleteAdmin(user: AdminProfile): Promise<any> {
  return nodepress
    .delete<AdminProfile>(`${ADMIN_API_PATH}/${user.id}`)
    .then((response) => response.result)
}

export function deleteAdmins(userIds: number[]) {
  return nodepress
    .delete(ADMIN_API_PATH, { data: { ids: userIds } })
    .then((response) => response.result)
}
