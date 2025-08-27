import React, { useEffect } from 'react'
import { Button, Input, Select, Space, Flex, Form } from 'antd'
import * as Icons from '@ant-design/icons'
import { Trans } from '@/i18n'
import { SortSelect } from '@/components/common/SortSelect'
import { SelectWithInput } from '@/components/common/SelectWithInput'
import { SortTypeBase } from '@/constants/sort'
import { MarkedState } from '@/constants/feedback'
import { clearEmptyKeys, getSearchParamsObject } from '@/transforms/key-value'
import { GameSettingTypeLabels, GameStateLabels } from '@/constants/gameSettings'

export const SELECT_ALL_VALUE = 'ALL'
export const DEFAULT_FILTER_PARAMS = {}

export type FilterParams = typeof DEFAULT_FILTER_PARAMS
export const getQueryParams = (params: URLSearchParams) => getSearchParamsObject(params)

export interface ListFiltersProps {
  loading: boolean
  keyword: string
  params: FilterParams
  onParamsSearch(value: Partial<FilterParams>): void
  onKeywordChange(keyword: string): void
  onKeywordSearch(): void
  onResetRefresh(): void
  extra?: React.ReactNode
}

export const ListFilters: React.FC<ListFiltersProps> = (props) => {
  const [form] = Form.useForm<FilterParams>()

  useEffect(() => {
    const formData = getQueryParams(props.params)
    form.resetFields()
    form.setFieldsValue(formData)
  }, [props.params])

  const onSearch = () => {
    form.validateFields().then((values) => {
      const params = clearEmptyKeys(values)
      props.onParamsSearch(params)
    })
  }

  const onClear = () => {
    props.onParamsSearch({})
  }

  return (
    <Flex justify="space-between" gap="middle" wrap>
      <Form form={form}>
        <Space wrap align="start">
          <Form.Item name="name">
            <Input placeholder="名称" style={{ width: 110 }} />
          </Form.Item>
          <Form.Item name="type">
            <Select
              placeholder="类型"
              options={Object.entries(GameSettingTypeLabels).map(([value, label]) => ({
                label,
                value
              }))}
              style={{ width: 110 }}
            />
          </Form.Item>
          <Form.Item name="state">
            <Select
              placeholder="状态"
              options={Object.entries(GameStateLabels).map(([value, label]) => ({
                label,
                value
              }))}
              style={{ width: 110 }}
            />
          </Form.Item>
          {/* <Input
            placeholder="openId"
            style={{ width: 110 }}
            disabled={props.loading}
            value={formData.openId}
            onChange={(event) => props.onParamsChange({ openId: event.target.value })}
          /> */}
          <Button icon={<Icons.SearchOutlined />} loading={props.loading} onClick={onSearch}>
            搜索
          </Button>
          <Button icon={<Icons.ReloadOutlined />} loading={props.loading} onClick={onClear}>
            <span>
              <Trans i18nKey="common.list.filter.refresh_with_reset" />
            </span>
          </Button>
        </Space>
      </Form>
      <Space>{props.extra}</Space>
    </Flex>
  )
}
