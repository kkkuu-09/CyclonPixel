import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { Account, getMarkedByBoolean } from '@/constants/account'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'

export interface TableListProps {
  loading: boolean
  data: Account[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(account: Account, index: number): void
  onDelete(account: Account, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Account>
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
          dataIndex: 'id',
          sorter: (a, b) => a.id - b.id
        },
        {
          title: '用户id',
          width: 60,
          align: 'center',
          dataIndex: 'userId',
          sorter: (a, b) => a.userId - b.userId
        },
        {
          title: '余额',
          width: 60,
          align: 'center',
          dataIndex: 'balance',
          render: (value) => value / 100,
          sorter: (a, b) => a.balance - b.balance
        },
        {
          title: '冻结',
          width: 60,
          align: 'center',
          dataIndex: 'freeze',
          render: (value) => value / 100,
          sorter: (a, b) => a.freeze - b.freeze
        },
        {
          title: '是否启用',
          width: 80,
          align: 'center',
          dataIndex: 'isActive',
          render: (value) => (value ? '是' : '否'),
          sorter: (a, b) => a.isActive - b.isActive
          // render: (_, account) => (
          //   <Statistic prefix={account.emotion_emoji} value={account.emotion} />
          // )
        }
        // {
        //   title: '操作',
        //   width: 120,
        //   dataIndex: 'actions',
        //   render: (_, account, index) => (
        //     <Space direction="vertical">
        //       <Button
        //         size="small"
        //         type="text"
        //         block={true}
        //         icon={<Icons.EditOutlined />}
        //         onClick={() => props.onEdit(account, index)}
        //       >
        //         详情
        //       </Button>
        //       <Button
        //         size="small"
        //         type="text"
        //         danger={true}
        //         block={true}
        //         icon={<Icons.DeleteOutlined />}
        //         onClick={() => props.onDelete(account, index)}
        //       >
        //         删除
        //       </Button>
        //     </Space>
        //   )
        // }
      ]}
    />
  )
}
