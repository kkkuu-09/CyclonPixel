/**
 * @file Label page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/label'
import type { GetLabelParams } from '@/apis/label'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Label } from '@/constants/label'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'
import { TagsModal } from './TagsModal'

export const LabelPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const labels = useShallowReactive<ResponsePaginationData<Label>>({
    data: [],
    pagination: void 0
  })

  // filters
  const searchKeyword = useRef('')
  const [searchParams, setSearchParmas] = useSearchParams()

  const filterParams = useRef<FilterParams>({ ...DEFAULT_FILTER_PARAMS })

  // select
  const selectedIds = useRef<number[]>([])

  // form modal
  const isFormModalOpen = useRef(false)
  const activeEditLabelIndex = useRef<number | null>(null)
  const activeEditLabel = useComputed(() => {
    const index = activeEditLabelIndex.value
    return index !== null ? labels.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditLabelIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditLabelIndex.value = null
    isFormModalOpen.value = true
  }

  const tagsModalId = useRef<number | null>(null)

  const closeTagsModal = () => {
    tagsModalId.value = null
  }

  const openTagsModal = (id: number) => {
    tagsModalId.value = id
  }

  const fetchList = (params?: GetLabelParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getLabel(getParams)).then((response) => {
      labels.data = response.data
      labels.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: labels.pagination?.pageNum,
      pageSize: labels.pagination?.pageSize
    })
  }

  const createLabel = (label: Label) => {
    posting.promise(api.createLabel(label)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateLabel = (label: Label) => {
    const payload = {
      ...activeEditLabel.value,
      ...label
    }

    posting.promise(api.updateLabel(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteLabel = (label: Label) => {
    Modal.confirm({
      title: `确定要删除标签「 ${label.key} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteLabel([label.id as number]).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteLabels = (labelIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${labelIds.length} 个标签吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteLabel(labelIds).then(() => {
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

  useEffect(() => fetchList(), [searchParams])

  return (
    <Card
      bordered={false}
      title={`标签管理 ${labels.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新标签
        </Button>
      }
    >
      <ListFilters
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
                onClick: () => deleteLabels(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={labels.data}
        pagination={labels.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(label) => deleteLabel(label)}
        onSetting={(item) => (tagsModalId.value = item.id as number)}
      />
      <FormModal
        width={680}
        title={activeEditLabel.value ? '编辑标签' : '新标签'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditLabel.value}
        onCancel={closeModal}
        onSubmit={(label) => (activeEditLabel.value ? updateLabel(label) : createLabel(label))}
      />
      <TagsModal
        width={680}
        title="游戏设置"
        submitting={posting.state.value}
        open={!!tagsModalId.value}
        initData={tagsModalId.value}
        onCancel={() => (tagsModalId.value = null)}
        onSubmit={(label) => (activeEditLabel.value ? updateLabel(label) : createLabel(label))}
      />
    </Card>
  )
}
