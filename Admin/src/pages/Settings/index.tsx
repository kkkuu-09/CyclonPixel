/**
 * @file Settings page
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/settings'
import type { GetSettingsParams } from '@/apis/settings'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { Settings } from '@/constants/settings'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'

export const SettingsPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const settingss = useShallowReactive<ResponsePaginationData<Settings>>({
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
  const activeEditSettingsIndex = useRef<number | null>(null)
  const activeEditSettings = useComputed(() => {
    const index = activeEditSettingsIndex.value
    return index !== null ? settingss.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditSettingsIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditSettingsIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetSettingsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(filterParams.value),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getSettings(getParams)).then((response) => {
      settingss.data = response.data
      settingss.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: settingss.pagination?.pageNum,
      pageSize: settingss.pagination?.pageSize
    })
  }

  const createSettings = (settings: Settings) => {
    posting.promise(api.createSettings(settings)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateSettings = (settings: Settings) => {
    const payload = {
      ...activeEditSettings.value,
      ...settings
    }

    posting.promise(api.updateSettings(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteSettings = (settings: Settings) => {
    Modal.confirm({
      title: `确定要删除配置「 ${settings.key} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteSetting(settings.id as number).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteSettingss = (settingsIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${settingsIds.length} 个配置吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteSettings(settingsIds).then(() => {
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
      title={`配置管理 ${settingss.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新配置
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
                onClick: () => deleteSettingss(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={settingss.data}
        pagination={settingss.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(settings) => deleteSettings(settings)}
      />
      <FormModal
        width={680}
        title={activeEditSettings.value ? '编辑配置' : '新配置'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditSettings.value}
        onCancel={closeModal}
        onSubmit={(settings) =>
          activeEditSettings.value ? updateSettings(settings) : createSettings(settings)
        }
      />
    </Card>
  )
}
