import React, { useEffect } from 'react'
import { Button, Input, Select, Space, Flex, Form } from 'antd'
import * as Icons from '@ant-design/icons'
import { Trans } from '@/i18n'
import { SortSelect } from '@/components/common/SortSelect'
import { SelectWithInput } from '@/components/common/SelectWithInput'
import { SortTypeBase } from '@/constants/sort'
import { MarkedState } from '@/constants/feedback'
import {
  clearEmptyKeys,
  getOptions,
  getOptionsString,
  getSearchParamsObject
} from '@/transforms/key-value'
import { Account } from '@/constants/account'
import { Promotion, PromotionTypes } from '@/constants/promotion'
import { useOptionsByDict } from '@/enhancers/useOptionsByDict'

export const SELECT_ALL_VALUE = 'ALL'
export const DEFAULT_FILTER_PARAMS = {
  userId: '',
  openId: '',
  marked: false as boolean,
  sort: SortTypeBase.Desc
}

export type FilterParams = Partial<Promotion>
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
  const promptionTypeOptions = useOptionsByDict('PROMPTION_TYPE')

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
    <Flex justify="space-between" gap="middle" align="start" wrap>
      <Form form={form}>
        <Space wrap align="start">
          <Form.Item name="name">
            <Input placeholder="名称" style={{ width: 110 }} />
          </Form.Item>
          <Form.Item name="type">
            <Select placeholder="类型" options={promptionTypeOptions} style={{ width: 110 }} />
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
