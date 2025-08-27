import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Pagination } from '@/constants/nodepress'
import {
  AuditState,
  getAuditStatusByNumber,
  Withdraw,
  WithdrawType,
  WithdrawTypeLabels
} from '@/constants/withdraw'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'
import { MarkedState, YNStates } from '@/constants/account'
import { stringToYMD } from '@/transforms/date'

export interface TableListProps {
  loading: boolean
  data: Withdraw[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onAudit(withdraw: Partial<Withdraw>, index: number): void
  onDelete(withdraw: Withdraw, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Withdraw>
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
          title: 'Address',
          width: 60,
          align: 'center',
          dataIndex: 'address'
        },
        {
          title: 'Currency',
          width: 60,
          align: 'center',
          dataIndex: 'currency'
        },
        {
          title: 'Pair',
          width: 60,
          align: 'center',
          dataIndex: 'pair'
        },
        {
          title: '兑换率',
          width: 80,
          align: 'center',
          dataIndex: 'rate'
        },
        {
          title: '备注',
          align: 'center',
          dataIndex: 'remark'
        },
        {
          title: '审核状态',
          width: 90,
          align: 'center',
          dataIndex: 'status',
          render: (text: number) => getAuditStatusByNumber(text)?.name
        },
        {
          title: '审核备注',
          align: 'center',
          dataIndex: 'auditRemark'
        },
        {
          title: '审核时间',
          width: 60,
          align: 'center',
          dataIndex: 'auditTime',
          render: (text: string) => (text ? stringToYMD(text) : '')
        },
        // {
        //   title: '类型',
        //   width: 60,
        //   align: 'center',
        //   dataIndex: 'type',
        //   render: (v: WithdrawType) => WithdrawTypeLabels[v]
        // },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, withdraw, index) => (
            <Space direction="vertical">
              {withdraw.status === AuditState.Apply && (
                <Button
                  size="small"
                  type="text"
                  block={true}
                  icon={<Icons.EditOutlined />}
                  onClick={() => props.onAudit({ ...withdraw, status: void 0 }, index)}
                >
                  审核
                </Button>
              )}
              {/* <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(withdraw, index)}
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
