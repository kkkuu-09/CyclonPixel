import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { PromotionLog, getMarkedByBoolean } from '@/constants/promotion'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'
import { Link } from 'react-router-dom'

export interface TableListProps {
  loading: boolean
  data: PromotionLog[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(promotion: PromotionLog, index: number): void
  // onDelete(promotion: PromotionLog, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<PromotionLog>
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
          title: '任务id',
          width: 60,
          align: 'center',
          dataIndex: 'promotionId'
        },
        {
          title: '获得金额',
          width: 60,
          align: 'center',
          dataIndex: 'score',
          render: (value) => value / 100
        },
        {
          title: '积分流水id',
          width: 60,
          align: 'center',
          dataIndex: 'commissionId',
          render: (value) => <Link to={`/account-log?id=${value}`}>{value}</Link>
        },
        {
          title: '完成时间',
          width: 80,
          align: 'center',
          dataIndex: 'createdAt',
          render: stringToYMD
        }
        // {
        //   title: '操作',
        //   width: 120,
        //   dataIndex: 'actions',
        //   render: (_, promotion, index) => (
        //     <Space direction="vertical">
        //       <Button
        //         size="small"
        //         type="text"
        //         block={true}
        //         icon={<Icons.EditOutlined />}
        //         onClick={() => props.onEdit(promotion, index)}
        //       >
        //         详情
        //       </Button>
        //       <Button
        //         size="small"
        //         type="text"
        //         danger={true}
        //         block={true}
        //         icon={<Icons.DeleteOutlined />}
        //         onClick={() => props.onDelete(promotion, index)}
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
