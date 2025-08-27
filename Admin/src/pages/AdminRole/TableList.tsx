import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { AdminRole, getMarkedByBoolean } from '@/constants/adminRole'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'

export interface TableListProps {
  loading: boolean
  data: AdminRole[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(adminRole: AdminRole, index: number): void
  onDelete(adminRole: AdminRole, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<AdminRole>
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
          title: '角色名称',
          width: 60,
          align: 'center',
          dataIndex: 'name'
        },
        {
          title: '是否启用',
          width: 80,
          align: 'center',
          dataIndex: 'isActive',
          render: (value) => (value ? '是' : '否')
          // render: (_, adminRole) => (
          //   <Statistic prefix={adminRole.emotion_emoji} value={adminRole.emotion} />
          // )
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, adminRole, index) => (
            <Space direction="vertical">
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onEdit(adminRole, index)}
              >
                详情
              </Button>
              <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(adminRole, index)}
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
