/**
 * @file AdminRole
 * @author Surmon <https://github.com/surmon-china>
 */

import { ResponsePaginationData, GeneralPaginateQueryParams } from '@/constants/nodepress'
import { AdminRole, MarkedState } from '@/constants/adminRole'
import { SortTypeBase } from '@/constants/sort'
import nodepress from '@/services/nodepress'

export const ADMIN_ROLE_API_PATH = '/admin/role'

export interface GetAdminRolesParams extends GeneralPaginateQueryParams {
  keyword?: string
  tid?: number
  marked?: MarkedState
  sort?: SortTypeBase
}

export function getAdminRoles(params: GetAdminRolesParams = {}) {
  return nodepress
    .get<ResponsePaginationData<AdminRole>>(ADMIN_ROLE_API_PATH, { params })
    .then((response) => response.result)
}
export function getAllAdminRoles() {
  return nodepress
    .get<AdminRole[]>(ADMIN_ROLE_API_PATH + '/all')
    .then((response) => response.result)
}

export function createAdminRole(adminRole: AdminRole): Promise<any> {
  return nodepress
    .post<AdminRole>(`${ADMIN_ROLE_API_PATH}`, adminRole)
    .then((response) => response.result)
}

export function updateAdminRole(adminRole: AdminRole): Promise<any> {
  return nodepress
    .put<AdminRole>(`${ADMIN_ROLE_API_PATH}/${adminRole.id}`, adminRole)
    .then((response) => response.result)
}

export function deleteAdminRole(adminRole: AdminRole): Promise<any> {
  return nodepress
    .delete<AdminRole>(`${ADMIN_ROLE_API_PATH}/${adminRole.id}`)
    .then((response) => response.result)
}

export function deleteAdminRoles(adminRoleIds: number[]) {
  return nodepress
    .delete(ADMIN_ROLE_API_PATH, { data: { ids: adminRoleIds } })
    .then((response) => response.result)
}
