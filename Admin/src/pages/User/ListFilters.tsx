import React from 'react'
import { Button, Input, Select, Space, Flex } from 'antd'
import * as Icons from '@ant-design/icons'
import { Trans } from '@/i18n'
import { SortSelect } from '@/components/common/SortSelect'
import { SelectWithInput } from '@/components/common/SelectWithInput'
import { SortTypeBase } from '@/constants/sort'
import { MarkedState } from '@/constants/feedback'

export const SELECT_ALL_VALUE = 'ALL'
export const DEFAULT_FILTER_PARAMS = {
  marked: false as boolean,
  tid: SELECT_ALL_VALUE as number | typeof SELECT_ALL_VALUE,
  emotion: SELECT_ALL_VALUE as number | typeof SELECT_ALL_VALUE,
  sort: SortTypeBase.Desc,
  username: '',
  openId: ''
}

export type FilterParams = typeof DEFAULT_FILTER_PARAMS
export const getQueryParams = (params: FilterParams) => ({
  marked: params.marked ? MarkedState.Yes : void 0,
  tid: params.tid !== SELECT_ALL_VALUE ? params.tid : void 0,
  emotion: params.emotion !== SELECT_ALL_VALUE ? params.emotion : void 0,
  sort: params.sort,
  username: params.username || void 0,
  openId: params.openId || void 0
})

export interface ListFiltersProps {
  loading: boolean
  keyword: string
  params: FilterParams
  onParamsChange(value: Partial<FilterParams>): void
  onParamsSearch(): void
  onKeywordChange(keyword: string): void
  onKeywordSearch(): void
  onResetRefresh(): void
  extra?: React.ReactNode
}

export const ListFilters: React.FC<ListFiltersProps> = (props) => {
  return (
    <Flex justify="space-between" gap="middle" wrap>
      <Space wrap>
        <Input
          placeholder="名称"
          style={{ width: 110 }}
          disabled={props.loading}
          value={props.params.username}
          onChange={(event) => props.onParamsChange({ username: event.target.value })}
        />
        <Input
          placeholder="openId"
          style={{ width: 110 }}
          disabled={props.loading}
          value={props.params.openId}
          onChange={(event) => props.onParamsChange({ openId: event.target.value })}
        />
        <Button
          icon={<Icons.SearchOutlined />}
          loading={props.loading}
          onClick={props.onParamsSearch}
        >
          搜索
        </Button>
        <Button
          icon={<Icons.ReloadOutlined />}
          loading={props.loading}
          onClick={props.onResetRefresh}
        >
          <span>
            <Trans i18nKey="common.list.filter.refresh_with_reset" />
          </span>
        </Button>
      </Space>
      <Space>{props.extra}</Space>
    </Flex>
  )
}
