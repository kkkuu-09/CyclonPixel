import React, { useEffect } from 'react'
import { Button, Input, Select, Space, Flex } from 'antd'
import * as Icons from '@ant-design/icons'
import { Trans } from '@/i18n'
import { SortSelect } from '@/components/common/SortSelect'
import { SelectWithInput } from '@/components/common/SelectWithInput'
import { SortTypeBase } from '@/constants/sort'
import { MarkedState } from '@/constants/feedback'
import { clearEmptyKeys, getSearchParamsObject } from '@/transforms/key-value'
import { Form } from 'antd/lib'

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
export const getQueryParams = (params: URLSearchParams) => getSearchParamsObject(params)

export interface ListFiltersProps {
  loading: boolean
  keyword: string
  params: URLSearchParams
  onParamsSearch(value: Partial<FilterParams>): void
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
          <Form.Item name="username">
            <Input placeholder="用户名" style={{ width: 110 }} />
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
