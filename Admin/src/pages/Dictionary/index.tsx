/**
 * @file Dictionary page
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/dictionary'
import type { GetDictionarysParams } from '@/apis/dictionary'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Dictionary } from '@/constants/dictionary'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'

export const DictionaryPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const dictionarys = useShallowReactive<ResponsePaginationData<Dictionary>>({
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
  const activeEditDictionaryIndex = useRef<number | null>(null)
  const activeEditDictionary = useComputed(() => {
    const index = activeEditDictionaryIndex.value
    return index !== null ? dictionarys.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditDictionaryIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditDictionaryIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetDictionarysParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(filterParams.value),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getDictionarys(getParams)).then((response) => {
      dictionarys.data = response.data
      dictionarys.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: dictionarys.pagination?.pageNum,
      pageSize: dictionarys.pagination?.pageSize
    })
  }

  const createDictionary = (dictionary: Dictionary) => {
    posting.promise(api.createDictionary(dictionary)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateDictionary = (dictionary: Dictionary) => {
    const payload = {
      ...activeEditDictionary.value,
      ...dictionary
    }

    posting.promise(api.updateDictionary(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteDictionary = (dictionary: Dictionary) => {
    Modal.confirm({
      title: `确定要删除字典「 ${dictionary.dictionaryname} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteDictionary(dictionary).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteDictionarys = (dictionaryIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${dictionaryIds.length} 个字典吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteDictionarys(dictionaryIds).then(() => {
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
      title={`字典管理 ${dictionarys.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新字典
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
                onClick: () => deleteDictionarys(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={dictionarys.data}
        pagination={dictionarys.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(dictionary) => deleteDictionary(dictionary)}
      />
      <FormModal
        width={680}
        title={activeEditDictionary.value ? '编辑字典' : '新字典'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditDictionary.value}
        onCancel={closeModal}
        onSubmit={(dictionary) =>
          activeEditDictionary.value ? updateDictionary(dictionary) : createDictionary(dictionary)
        }
      />
    </Card>
  )
}
