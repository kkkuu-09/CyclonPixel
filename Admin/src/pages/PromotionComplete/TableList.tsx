import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { PromotionComplete, getMarkedByBoolean } from '@/constants/promotion'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'

export interface TableListProps {
  loading: boolean
  data: PromotionComplete[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(promotion: PromotionComplete, index: number): void
  // onDelete(promotion: PromotionComplete, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<PromotionComplete>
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
          title: '完成次数',
          width: 60,
          align: 'center',
          dataIndex: 'times'
        },
        {
          title: '最新完成时间',
          width: 60,
          align: 'center',
          dataIndex: 'updatedAt',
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
