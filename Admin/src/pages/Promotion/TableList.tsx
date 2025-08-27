import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import {
  Promotion,
  PromotionType,
  PromotionTypes,
  getMarkedByBoolean
} from '@/constants/promotion'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'

export interface TableListProps {
  loading: boolean
  data: Promotion[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(promotion: Promotion, index: number): void
  onDelete(promotion: Promotion, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Promotion>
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
          title: '任务名称',
          width: 60,
          align: 'center',
          dataIndex: 'name',
          sorter: (a, b) => a.name.localeCompare(b.name)
        },
        {
          title: '任务类型',
          width: 60,
          align: 'center',
          dataIndex: 'type',
          render: (value: PromotionType) => PromotionTypes[value],
          sorter: (a, b) => a.type - b.type
        },
        {
          title: '链接',
          width: 60,
          align: 'center',
          dataIndex: 'link',
          sorter: (a, b) => a.link.localeCompare(b.link)
        },
        {
          title: '完成次数',
          width: 60,
          align: 'center',
          dataIndex: 'count',
          sorter: (a, b) => a.count - b.count
        },
        {
          title: '每次完成收益',
          width: 60,
          align: 'center',
          dataIndex: 'score',
          render: (value) => value,
          sorter: (a, b) => a.score - b.score
        },
        {
          title: '每人最大完成次数',
          width: 60,
          align: 'center',
          dataIndex: 'maxTimes',
          sorter: (a, b) => a.maxTimes - b.maxTimes
        },
        {
          title: '是否启用',
          width: 80,
          align: 'center',
          dataIndex: 'isActive',
          render: (value) => (value ? '是' : '否'),
          sorter: (a, b) => a.isActive - b.isActive
          // render: (_, promotion) => (
          //   <Statistic prefix={promotion.emotion_emoji} value={promotion.emotion} />
          // )
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, promotion, index) => (
            <Space direction="vertical">
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onEdit(promotion, index)}
              >
                详情
              </Button>
              <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(promotion, index)}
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
