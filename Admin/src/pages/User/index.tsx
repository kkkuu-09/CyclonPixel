/**
 * @file User page
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/user'
import type { GetUsersParams } from '@/apis/user'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { User } from '@/constants/user'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { InviteModal } from './InviteModal'

export const UserPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const users = useShallowReactive<ResponsePaginationData<User>>({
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
  const activeEditUserIndex = useRef<number | null>(null)
  const activeEditUser = useComputed(() => {
    const index = activeEditUserIndex.value
    return index !== null ? users.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditUserIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditUserIndex.value = null
    isFormModalOpen.value = true
  }

  const isInviteModalOpen = useRef(false)
  const activeInviteIndex = useRef<number | null>(null)
  const activeInviteUser = useComputed(() => {
    const index = activeInviteIndex.value
    return index !== null ? users.data[index] : null
  })

  const closeInviteModal = () => {
    isInviteModalOpen.value = false
  }

  const openInviteModal = (index: number) => {
    activeInviteIndex.value = index
    isInviteModalOpen.value = true
  }

  const fetchList = (params?: GetUsersParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(filterParams.value),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getUsers(getParams)).then((response) => {
      users.data = response.data
      users.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: users.pagination?.pageNum,
      pageSize: users.pagination?.pageSize
    })
  }

  const createUser = (user: User) => {
    posting.promise(api.createUser(user)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateUser = (user: User) => {
    const payload = {
      ...activeEditUser.value,
      ...user
    }

    posting.promise(api.updateUser(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteUser = (user: User) => {
    Modal.confirm({
      title: `确定要删除用户「 ${user.username} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteUser(user).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteUsers = (userIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${userIds.length} 个用户吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteUsers(userIds).then(() => {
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
      title={`用户管理 ${users.pagination?.total ?? '-'}`}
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
                onClick: () => deleteUsers(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={users.data}
        pagination={users.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onViewInvited={(_, index) => openInviteModal(index)}
        onDelete={(user) => deleteUser(user)}
      />
      <FormModal
        width={680}
        title={activeEditUser.value ? '编辑用户' : '新用户'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditUser.value}
        onCancel={closeModal}
        onSubmit={(user) => (activeEditUser.value ? updateUser(user) : createUser(user))}
      />
      <InviteModal
        width={680}
        title="被邀请人"
        open={isInviteModalOpen.value}
        userId={activeInviteUser.value?.id}
        onClose={closeInviteModal}
      />
    </Card>
  )
}
