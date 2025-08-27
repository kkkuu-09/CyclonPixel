import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Placeholder } from '@/components/common/Placeholder'
import { UniversalText } from '@/components/common/UniversalText'
import { IPLocation } from '@/components/common/IPLocation'
import { Pagination } from '@/constants/nodepress'
import { User, getMarkedByBoolean } from '@/constants/user'
import { parseBrowser, parseOS, parseDevice } from '@/transforms/ua'
import { stringToYMD } from '@/transforms/date'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'

export interface TableListProps {
  loading: boolean
  data: User[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(user: User, index: number): void
  onViewInvited(user: User, index: number): void
  onDelete(user: User, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<User>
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
          dataIndex: 'nickname'
        },
        {
          title: 'openid',
          width: 60,
          align: 'center',
          dataIndex: 'openid'
        },
        {
          title: '是否启用',
          width: 80,
          align: 'center',
          dataIndex: 'isActive',
          render: (value) => (value ? '是' : '否')
          // render: (_, user) => (
          //   <Statistic prefix={user.emotion_emoji} value={user.emotion} />
          // )
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, user, index) => (
            <Space direction="vertical">
              <Link
                className={styles.link}
                to={`${RoutesPath[RoutesKey.Account]}?userId=${user.id}`}
              >
                查看账户
              </Link>
              <Link
                className={styles.link}
                to={`${RoutesPath[RoutesKey.AccountLog]}?userId=${user.id}`}
              >
                查看流水
              </Link>
              <Link
                className={styles.link}
                to={`${RoutesPath[RoutesKey.PromotionLog]}?userId=${user.id}`}
              >
                查看推广记录
              </Link>
              <Button
                size="small"
                type="link"
                block={true}
                onClick={() => props.onViewInvited(user, index)}
              >
                被邀请人
              </Button>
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
