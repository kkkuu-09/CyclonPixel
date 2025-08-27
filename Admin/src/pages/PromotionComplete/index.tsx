/**
 * @file PromotionComplete page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/promotion'
import type { GetPromotionCompletesParams } from '@/apis/promotion'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { PromotionComplete } from '@/constants/promotion'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'

export const PromotionCompletePage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const promotions = useShallowReactive<ResponsePaginationData<PromotionComplete>>({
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
  const activeEditPromotionCompleteIndex = useRef<number | null>(null)
  const activeEditPromotionComplete = useComputed(() => {
    const index = activeEditPromotionCompleteIndex.value
    return index !== null ? promotions.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditPromotionCompleteIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditPromotionCompleteIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetPromotionCompletesParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getPromotionCompletes(getParams)).then((response) => {
      promotions.data = response.data
      promotions.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: promotions.pagination?.pageNum,
      pageSize: promotions.pagination?.pageSize
    })
  }

  // const createPromotionComplete = (promotion: PromotionComplete) => {
  //   posting.promise(api.createPromotionComplete(promotion)).then(() => {
  //     closeModal()
  //     refreshList()
  //   })
  // }

  // const updatePromotionComplete = (promotion: PromotionComplete) => {
  //   const payload = {
  //     ...activeEditPromotionComplete.value,
  //     ...promotion
  //   }

  //   posting.promise(api.updatePromotionComplete(payload)).then(() => {
  //     closeModal()
  //     refreshList()
  //   })
  // }

  // const deletePromotionComplete = (promotion: PromotionComplete) => {
  //   Modal.confirm({
  //     title: `确定要删除账户吗 （余额： ${promotion.balance / 100}）？`,
  //     content: '删除后不可恢复',
  //     centered: true,
  //     onOk: () => {
  //       return api.deletePromotionComplete(promotion).then(() => {
  //         refreshList()
  //       })
  //     }
  //   })
  // }

  // const deletePromotionCompletes = (promotionIds: number[]) => {
  //   Modal.confirm({
  //     title: `确定要删除 ${promotionIds.length} 个账户吗？`,
  //     content: '删除后不可恢复',
  //     centered: true,
  //     onOk: () => {
  //       return api.deletePromotionCompletes(promotionIds).then(() => {
  //         refreshList()
  //       })
  //     }
  //   })
  // }

  useEffect(() => fetchList(), [searchParams])

  return (
    <Card
      bordered={false}
      title={`推广任务完成记录 ${promotions.pagination?.total ?? '-'}`}
      // extra={
      //   <Button
      //     type="primary"
      //     size="small"
      //     icon={<Icons.PlusOutlined />}
      //     onClick={openCreateModal}
      //   >
      //     创建新任务
      //   </Button>
      // }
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
        //         onClick: () => deletePromotionCompletes(selectedIds.value)
        //       }
        //     ]}
        //   />
        // }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={promotions.data}
        pagination={promotions.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        // onDelete={(promotion) => deletePromotionComplete(promotion)}
      />
      {/* <FormModal
        width={680}
        title={activeEditPromotionComplete.value ? '编辑账户' : '新账户'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditPromotionComplete.value}
        onCancel={closeModal}
        onSubmit={(promotion) =>
          activeEditPromotionComplete.value ? updatePromotionComplete(promotion) : createPromotionComplete(promotion)
        }
      /> */}
    </Card>
  )
}
