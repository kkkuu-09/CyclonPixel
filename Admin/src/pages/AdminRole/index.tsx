/**
 * @file AdminRole page
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/adminRole'
import type { GetAdminRolesParams } from '@/apis/adminRole'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { AdminRole } from '@/constants/adminRole'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'

export const AdminRolePage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const adminRoles = useShallowReactive<ResponsePaginationData<AdminRole>>({
    data: [],
    pagination: void 0
  })

  // filters
  const searchKeyword = useRef('')

  const filterParams = useRef<FilterParams>({ ...DEFAULT_FILTER_PARAMS })

  // select
  const selectedIds = useRef<number[]>([])

  // form modal
  const isFormModalOpen = useRef(false)
  const activeEditAdminRoleIndex = useRef<number | null>(null)
  const activeEditAdminRole = useComputed(() => {
    const index = activeEditAdminRoleIndex.value
    return index !== null ? adminRoles.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditAdminRoleIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditAdminRoleIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetAdminRolesParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(filterParams.value),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getAdminRoles(getParams)).then((response) => {
      adminRoles.data = response.data
      adminRoles.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: adminRoles.pagination?.pageNum,
      pageSize: adminRoles.pagination?.pageSize
    })
  }

  const createAdminRole = (adminRole: AdminRole) => {
    posting.promise(api.createAdminRole(adminRole)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateAdminRole = (adminRole: AdminRole) => {
    const payload = {
      ...activeEditAdminRole.value,
      ...adminRole
    }

    posting.promise(api.updateAdminRole(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteAdminRole = (adminRole: AdminRole) => {
    Modal.confirm({
      title: `确定要删除角色「 ${adminRole.name} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAdminRole(adminRole).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteAdminRoles = (adminRoleIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${adminRoleIds.length} 个角色吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAdminRoles(adminRoleIds).then(() => {
          refreshList()
        })
      }
    })
  }

  const resetParamsAndRefresh = () => {
    searchKeyword.value = ''
    filterParams.value = { ...DEFAULT_FILTER_PARAMS }
    fetchList()
  }

  // useWatch(
  //   () => filterParams.value,
  //   () => fetchList(),
  //   { deep: true }
  // )

  onMounted(() => {
    fetchList()
  })

  return (
    <Card
      bordered={false}
      title={`角色管理 ${adminRoles.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新角色
        </Button>
      }
    >
      <ListFilters
        loading={fetching.state.value}
        keyword={searchKeyword.value}
        onKeywordChange={(keyword) => (searchKeyword.value = keyword)}
        params={filterParams.value}
        onParamsChange={(value) => {
          filterParams.value = { ...filterParams.value, ...value }
        }}
        onParamsSearch={() => fetchList()}
        onKeywordSearch={() => fetchList()}
        onResetRefresh={resetParamsAndRefresh}
        extra={
          <DropdownMenu
            text="批量操作"
            disabled={!selectedIds.value.length}
            options={[
              {
                label: '批量删除',
                icon: <Icons.DeleteOutlined />,
                onClick: () => deleteAdminRoles(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={adminRoles.data}
        pagination={adminRoles.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(adminRole) => deleteAdminRole(adminRole)}
      />
      <FormModal
        width={680}
        title={activeEditAdminRole.value ? '编辑角色' : '新角色'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditAdminRole.value}
        onCancel={closeModal}
        onSubmit={(adminRole) =>
          activeEditAdminRole.value ? updateAdminRole(adminRole) : createAdminRole(adminRole)
        }
      />
    </Card>
  )
}
