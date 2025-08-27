/**
 * @file GameSettings page
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect } from 'react'
import { useShallowReactive, useRef, onMounted, useComputed, useWatch } from 'veact'
import { useLoading } from 'veact-use'
import { Button, Card, Divider, Modal } from 'antd'
import * as Icons from '@ant-design/icons'
import * as api from '@/apis/gameSettings'
import type { GetGameSettingsParams } from '@/apis/gameSettings'
import { DropdownMenu } from '@/components/common/DropdownMenu'
import { ResponsePaginationData } from '@/constants/nodepress'
import { GameSettings } from '@/constants/gameSettings'
import { useTranslation } from '@/i18n'
import { scrollTo } from '@/services/scroller'
import { FilterParams, ListFilters, DEFAULT_FILTER_PARAMS, getQueryParams } from './ListFilters'
import { TableList } from './TableList'
import { FormModal } from './FormModal'
import { useSearchParams } from 'react-router-dom'

export const GameSettingsPage: React.FC = () => {
  const { i18n } = useTranslation()
  const fetching = useLoading()
  const posting = useLoading()
  const gameSettingss = useShallowReactive<ResponsePaginationData<GameSettings>>({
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
  const activeEditGameSettingsIndex = useRef<number | null>(null)
  const activeEditGameSettings = useComputed(() => {
    const index = activeEditGameSettingsIndex.value
    return index !== null ? gameSettingss.data[index] : null
  })

  const closeModal = () => {
    isFormModalOpen.value = false
  }

  const openEditModal = (index: number) => {
    activeEditGameSettingsIndex.value = index
    isFormModalOpen.value = true
  }

  const openCreateModal = () => {
    activeEditGameSettingsIndex.value = null
    isFormModalOpen.value = true
  }

  const fetchList = (params?: GetGameSettingsParams) => {
    const getParams = {
      ...params,
      ...getQueryParams(searchParams),
      keyword: searchKeyword.value || void 0
    }

    fetching.promise(api.getGameSettings(getParams)).then((response) => {
      gameSettingss.data = response.data
      gameSettingss.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  const refreshList = () => {
    fetchList({
      pageNum: gameSettingss.pagination?.pageNum,
      pageSize: gameSettingss.pagination?.pageSize
    })
  }

  const createGameSettings = (gameSettings: GameSettings) => {
    posting.promise(api.createGameSettings(gameSettings)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const updateGameSettings = (gameSettings: GameSettings) => {
    const payload = {
      ...activeEditGameSettings.value,
      ...gameSettings
    }

    posting.promise(api.updateGameSettings(payload)).then(() => {
      closeModal()
      refreshList()
    })
  }

  const deleteGameSettings = (gameSettings: GameSettings) => {
    Modal.confirm({
      title: `确定要删除游戏「 ${gameSettings.key} 」吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteGameSettings([gameSettings.id as number]).then(() => {
          refreshList()
        })
      }
    })
  }

  const deleteGameSettingss = (gameSettingsIds: number[]) => {
    Modal.confirm({
      title: `确定要删除 ${gameSettingsIds.length} 个游戏吗？`,
      content: '删除后不可恢复',
      centered: true,
      onOk: () => {
        return api.deleteGameSettings(gameSettingsIds).then(() => {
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
      title={`游戏管理 ${gameSettingss.pagination?.total ?? '-'}`}
      extra={
        <Button
          type="primary"
          size="small"
          icon={<Icons.PlusOutlined />}
          onClick={openCreateModal}
        >
          创建新游戏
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
                onClick: () => deleteGameSettingss(selectedIds.value)
              }
            ]}
          />
        }
      />
      <Divider />
      <TableList
        loading={fetching.state.value}
        data={gameSettingss.data}
        pagination={gameSettingss.pagination}
        selectedIds={selectedIds.value}
        onSelect={(ids) => (selectedIds.value = ids)}
        onPaginate={(pageNum, pageSize) => fetchList({ pageNum, pageSize })}
        onEdit={(_, index) => openEditModal(index)}
        onDelete={(gameSettings) => deleteGameSettings(gameSettings)}
      />
      <FormModal
        width={680}
        title={activeEditGameSettings.value ? '编辑游戏' : '新游戏'}
        submitting={posting.state.value}
        open={isFormModalOpen.value}
        initData={activeEditGameSettings.value}
        onCancel={closeModal}
        onSubmit={(gameSettings) =>
          activeEditGameSettings.value
            ? updateGameSettings(gameSettings)
            : createGameSettings(gameSettings)
        }
      />
    </Card>
  )
}
