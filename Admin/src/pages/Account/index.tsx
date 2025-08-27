/**
 * @file Account page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/account'
import type { GetAccountsParams } from '@/apis/account'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Account } from '@/constants/account'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'
import { RechargeModal } from './RechargeModal'

export const AccountPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const accounts = useShallowReactive<ResponsePaginationData<Account>>({
    data: [],
    pagination: void 0
  })

  // filters
  const searchKeyword = useRef('')

  const [searchParams, setSearchParmas] = useSearchParams()

  // const filterParams = useRef<FilterParams>({ ...searchParams, ...DEFAULT_FILTER_PARAMS })

  // select
  const selectedIds = useRef<number[]>([])

  // form modal
  const isFormModalOpen = useRef(false)
  const activeEditAccountIndex = useRef<number | null>(null)
  const activeEditAccount = useComputed(() => {
    const index = activeEditAccountIndex.value
    return index !== null ? accounts.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditAccountIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditAccountIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetAccountsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getAccounts(getParams)).then((response) => {
      accounts.data = response.data
      accounts.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: accounts.pagination?.pageNum,
      pageSize: accounts.pagination?.pageSize
    })
  }

  const createAccount = (account: Account) => {
    posting.promise(api.createAccount(account)).then(() => {
      closeModal()
      refreshList()
    })
  }
  const rechargeAccount = (account: api.AccountChangeDTO) => {
    debugger
    posting.promise(api.rechargeAccount(account)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateAccount = (account: Account) => {
    const payload = {
      ...activeEditAccount.value,
      ...account
    }

    posting.promise(api.updateAccount(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteAccount = (account: Account) => {
    Modal.confirm({
      title: `确定要删除账户吗 （余额： ${account.balance / 100}）？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAccount(account).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteAccounts = (accountIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${accountIds.length} 个账户吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteAccounts(accountIds).then(() => {
          refreshList()
        })
      }
    })
  }

  useEffect(() => fetchList(), [searchParams])

  return (
    <Card
      bordered={false}
      title={`账户管理 ${accounts.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          充值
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
        // extra={
        //   <DropdownMenu
        //     text="批量操作"
        //     disabled={!selectedIds.value.length}
        //     options={[
        //       {
        //         label: '批量删除',
        //         icon: <Icons.DeleteOutlined />,
        //         onClick: () => deleteAccounts(selectedIds.value)
        //       }
        //     ]}
        //   />
        // }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={accounts.data}
        pagination={accounts.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(account) => deleteAccount(account)}
      />
      <RechargeModal
        width={680}
        title="账户充值"
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditAccount.value}
        onCancel={closeModal}
        onSubmit={(account) => rechargeAccount(account)}
      />
    </Card>
  )
}
