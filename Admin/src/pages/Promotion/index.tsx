/**
 * @file Promotion page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/promotion'
import type { GetPromotionsParams } from '@/apis/promotion'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Promotion } from '@/constants/promotion'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'

export const PromotionPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const promotions = useShallowReactive<ResponsePaginationData<Promotion>>({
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
  const activeEditPromotionIndex = useRef<number | null>(null)
  const activeEditPromotion = useComputed(() => {
    const index = activeEditPromotionIndex.value
    return index !== null ? promotions.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditPromotionIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditPromotionIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetPromotionsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getPromotions(getParams)).then((response) => {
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

  const createPromotion = (promotion: Promotion) => {
    posting.promise(api.createPromotion(promotion)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updatePromotion = (promotion: Promotion) => {
    const payload = {
      ...activeEditPromotion.value,
      ...promotion
    }

    posting.promise(api.updatePromotion(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deletePromotion = (promotion: Promotion) => {
    Modal.confirm({
      title: `确定要删除任务${promotion.name}吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deletePromotion(promotion).then(() => {
          refreshList()
        })
      }
    })
  }

  const deletePromotions = (promotionIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${promotionIds.length} 个账户吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deletePromotions(promotionIds).then(() => {
          refreshList()
        })
      }
    })
  }

  useEffect(() => fetchList(), [searchParams])

  return (
    <Card
      bordered={false}
      title={`推广任务管理 ${promotions.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新任务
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
        //         onClick: () => deletePromotions(selectedIds.value)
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
        onDelete={(promotion) => deletePromotion(promotion)}
      />
      <FormModal
        width={680}
        title={activeEditPromotion.value ? '编辑任务' : '新任务'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditPromotion.value}
        onCancel={closeModal}
        onSubmit={(promotion) =>
          activeEditPromotion.value ? updatePromotion(promotion) : createPromotion(promotion)
        }
      />
    </Card>
  )
}
