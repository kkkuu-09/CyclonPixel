import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Pagination } from '@/constants/nodepress'
import { Dictionary, DictionaryType, DictionaryTypeLabels } from '@/constants/dictionary'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'
import { MarkedState, YNStates } from '@/constants/account'

export interface TableListProps {
  loading: boolean
  data: Dictionary[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(dictionary: Dictionary, index: number): void
  onDelete(dictionary: Dictionary, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Dictionary>
      rowKey="id"
      loading={props.loading}
      dataSource={props.data}
      rowSelection={{
        selectedRowKeys: props.selectedIds,
        onChange: props.onSelect
      }}
      pagination={{
        pageSizeOptions: ['10', '20', '50'],
        current: props.pagination?.pageNum,
        pageSize: props.pagination?.pageSize,
        total: props.pagination?.total,
        showSizeChanger: true,
        onChange: props.onPaginate
      }}
      columns={[
        {
          title: 'ID',
          width: 40,
          dataIndex: 'id'
        },
        {
          title: '关键词',
          width: 60,
          align: 'center',
          dataIndex: 'key'
        },
        {
          title: '关联Id',
          width: 60,
          align: 'center',
          dataIndex: 'relevanceId'
        },
        {
          title: '是否默认',
          width: 60,
          align: 'center',
          dataIndex: 'default',
          render: (text: boolean) => (text ? '是' : '否')
        },
        {
          title: '排序',
          width: 60,
          align: 'center',
          dataIndex: 'sort'
        },
        {
          title: '备注',
          width: 60,
          align: 'center',
          dataIndex: 'remark'
        },
        {
          title: '类型',
          width: 60,
          align: 'center',
          dataIndex: 'type',
          render: (v: DictionaryType) => DictionaryTypeLabels[v]
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, dictionary, index) => (
            <Space direction="vertical">
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onEdit(dictionary, index)}
              >
                详情
              </Button>
              {/* <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(dictionary, index)}
              >
                删除
              </Button> */}
            </Space>
          )
        }
      ]}
    />
  )
}
