/**
 * @file PromotionTake page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/promotion'
import type { GetPromotionTakesParams } from '@/apis/promotion'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { PromotionTake } from '@/constants/promotion'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'

export const PromotionTakePage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const promotions = useShallowReactive<ResponsePaginationData<PromotionTake>>({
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
  const activeEditPromotionTakeIndex = useRef<number | null>(null)
  const activeEditPromotionTake = useComputed(() => {
    const index = activeEditPromotionTakeIndex.value
    return index !== null ? promotions.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditPromotionTakeIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditPromotionTakeIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetPromotionTakesParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getPromotionTakes(getParams)).then((response) => {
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

  useEffect(() => fetchList(), [searchParams])

  return (
    <Card
      bordered={false}
      title={`推广任务管理 ${promotions.pagination?.total ?? '-'}`}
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
        //         onClick: () => deletePromotionTakes(selectedIds.value)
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
        // onDelete={(promotion) => deletePromotionTake(promotion)}
      />
      {/* <FormModal
        width={680}
        title={activeEditPromotionTake.value ? '编辑账户' : '新账户'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditPromotionTake.value}
        onCancel={closeModal}
        onSubmit={(promotion) =>
          activeEditPromotionTake.value
            ? updatePromotionTake(promotion)
            : createPromotionTake(promotion)
        }
      /> */}
    </Card>
  )
}
