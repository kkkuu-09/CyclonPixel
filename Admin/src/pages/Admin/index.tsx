/**
 * @file Admin page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/admin'
import type { GetAdminsParams } from '@/apis/admin'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Admin } from '@/constants/admin'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'

export const AdminPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const admins = useShallowReactive<ResponsePaginationData<Admin>>({
    data: [],
    pagination: void 0
  })

  const [searchParams, setSearchParmas] = useSearchParams()

  // filters
  const searchKeyword = useRef('')

  const filterParams = useRef<FilterParams>({ ...DEFAULT_FILTER_PARAMS })

  // select
  const selectedIds = useRef<number[]>([])

  // form modal
  const isFormModalOpen = useRef(false)
  const activeEditAdminIndex = useRef<number | null>(null)
  const activeEditAdmin = useComputed(() => {
    const index = activeEditAdminIndex.value
    return index !== null ? admins.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditAdminIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditAdminIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetAdminsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getAdmins(getParams)).then((response) => {
      admins.data = response.data
      admins.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: admins.pagination?.pageNum,
      pageSize: admins.pagination?.pageSize
    })
  }

  const createAdmin = (admin: Admin) => {
    posting.promise(api.createAdmin(admin)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateAdmin = (admin: Admin) => {
    const payload = {
      ...activeEditAdmin.value,
      ...admin
    }

    posting.promise(api.updateAdmin(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteAdmin = (admin: Admin) => {
    Modal.confirm({
      title: `确定要删除用户「 ${admin.username} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAdmin(admin).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteAdmins = (adminIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${adminIds.length} 个用户吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAdmins(adminIds).then(() => {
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

  useEffect(() => fetchList(), [searchParams])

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
      title={`用户管理 ${admins.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新用户
        </Button>
      }
    >
      <ListFilters
        loading={fetching.state.value}
        keyword={searchKeyword.value}
        params={searchParams}
        onParamsSearch={(value) => {
          setSearchParmas(value)
        }}
        extra={
          <DropdownMenu
            text="批量操作"
            disabled={!selectedIds.value.length}
            options={[
              {
                label: '批量删除',
                icon: <Icons.DeleteOutlined />,
                onClick: () => deleteAdmins(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={admins.data}
        pagination={admins.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(admin) => deleteAdmin(admin)}
      />
      <FormModal
        width={680}
        title={activeEditAdmin.value ? '编辑用户' : '新用户'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditAdmin.value}
        onCancel={closeModal}
        onSubmit={(admin) => (activeEditAdmin.value ? updateAdmin(admin) : createAdmin(admin))}
      />
    </Card>
  )
}
