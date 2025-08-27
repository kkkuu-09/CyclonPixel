/**
 * @file Withdraw page
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/withdraw'
import type { GetWithdrawsParams } from '@/apis/withdraw'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Withdraw } from '@/constants/withdraw'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'

export const WithdrawListPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const withdraws = useShallowReactive<ResponsePaginationData<Withdraw>>({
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
  const activeAuditWithdrawIndex = useRef<number | null>(null)
  const activeAuditWithdraw = useComputed(() => {
    const index = activeAuditWithdrawIndex.value
    return index !== null ? withdraws.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openAuditModal = (index: number) => {
    activeAuditWithdrawIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeAuditWithdrawIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetWithdrawsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(filterParams.value),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getWithdraws(getParams)).then((response) => {
      withdraws.data = response.data
      withdraws.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: withdraws.pagination?.pageNum,
      pageSize: withdraws.pagination?.pageSize
    })
  }

  const createWithdraw = (withdraw: Withdraw) => {
    posting.promise(api.createWithdraw(withdraw)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const auditWithdraw = (withdraw: Withdraw) => {
    Modal.confirm({
      title: `确定要「 ${withdraw.status === 1 ? '通过' : '拒绝'} 」审核吗？`,
      content: '审核后不可撤回',
      centered: true,
      onOk: () => {
        return api.auditWithdraw(withdraw).then(() => {
          closeModal()
          setTimeout(() => {
            refreshList()
          }, 300)
        })
      }
    })
    // posting.promise()
  }

  const deleteWithdraw = (withdraw: Withdraw) => {
    Modal.confirm({
      title: `确定要删除提现「 ${withdraw.withdrawname} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteWithdraw(withdraw).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteWithdraws = (withdrawIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${withdrawIds.length} 个提现吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteWithdraws(withdrawIds).then(() => {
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
      title={`提现管理 ${withdraws.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新提现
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
                onClick: () => deleteWithdraws(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={withdraws.data}
        pagination={withdraws.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onAudit={(_, index) => openAuditModal(index)}
        onDelete={(withdraw) => deleteWithdraw(withdraw)}
      />
      <FormModal
        width={680}
        title="提现审核"
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={{ ...activeAuditWithdraw.value, status: void 0 }}
        onCancel={closeModal}
        onSubmit={(withdraw) => {
          auditWithdraw(withdraw)
        }}
      />
    </Card>
  )
}
