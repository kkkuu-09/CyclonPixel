import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import {
  AccountLog,
  AccountLogType,
  accountLogTypes,
  getMarkedByBoolean
} from '@/constants/account'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'
import { Link } from 'react-router-dom'

export interface TableListProps {
  loading: boolean
  data: AccountLog[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(account: AccountLog, index: number): void
  onDelete(account: AccountLog, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<AccountLog>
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
          title: '用户id',
          width: 60,
          align: 'center',
          dataIndex: 'userId'
        },
        {
          title: '类型',
          width: 60,
          align: 'center',
          dataIndex: 'type',
          render: (value) => accountLogTypes[value as AccountLogType]
        },
        {
          title: '变动金额',
          width: 60,
          align: 'center',
          dataIndex: 'total',
          render: (value) => value / 100
        },
        {
          title: '订单id',
          width: 60,
          align: 'center',
          dataIndex: 'orderId'
        },
        // {
        //   title: '推广任务id',
        //   width: 60,
        //   align: 'center',
        //   dataIndex: 'promptId'
        // },
        {
          title: '充值人员',
          width: 60,
          align: 'center',
          dataIndex: 'adminId',
          render: (value) => <Link to={`/admin?id=${value}`}>{value}</Link>
        },
        {
          title: '交易时间',
          width: 60,
          align: 'center',
          dataIndex: 'createdAt',
          render: stringToYMD
        }
        // {
        //   title: '是否启用',
        //   width: 80,
        //   align: 'center',
        //   dataIndex: 'isActive',
        //   render: (value) => (value ? '是' : '否')
        //   // render: (_, account) => (
        //   //   <Statistic prefix={account.emotion_emoji} value={account.emotion} />
        //   // )
        // }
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
