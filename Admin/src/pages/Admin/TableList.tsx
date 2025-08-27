import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { Admin } from '@/constants/admin'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'

export interface TableListProps {
  loading: boolean
  data: Admin[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(user: Admin, index: number): void
  onDelete(user: Admin, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Admin>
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
          title: '登录名',
          width: 60,
          align: 'center',
          dataIndex: 'username'
        },
        {
          title: '昵称',
          width: 60,
          align: 'center',
          dataIndex: 'name'
        },
        {
          title: '角色',
          width: 60,
          align: 'center',
          dataIndex: 'roleName'
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, user, index) => (
            <Space direction="vertical">
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onEdit(user, index)}
              >
                详情
              </Button>
              <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(user, index)}
              >
                删除
              </Button>
            </Space>
          )
        }
      ]}
    />
  )
}
