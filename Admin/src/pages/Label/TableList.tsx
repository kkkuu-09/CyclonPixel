import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Pagination } from '@/constants/nodepress'
import { Settings, SettingsType, SettingsTypeLabels } from '@/constants/settings'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'
import { MarkedState, YNStates } from '@/constants/account'
import { LabelState, LabelStateLabels } from '@/constants/label'

export interface TableListProps {
  loading: boolean
  data: Settings[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(settings: Settings, index: number): void
  onSetting(settings: Settings): void
  onDelete(settings: Settings, index: number): void
}

export const TableList: React.FC<TableListProps> = (props) => {
  return (
    <Table<Settings>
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
          title: '标签名称',
          width: 60,
          align: 'center',
          dataIndex: 'LabelName'
        },
        {
          title: '描述',
          width: 60,
          align: 'center',
          dataIndex: 'description'
        },
        // {
        //   title: '是否默认',
        //   width: 60,
        //   align: 'center',
        //   dataIndex: 'default',
        //   render: (text: boolean) => (text ? '是' : '否')
        // },
        {
          title: '排序',
          width: 60,
          align: 'center',
          dataIndex: 'sort'
        },
        {
          title: '状态',
          width: 60,
          align: 'center',
          dataIndex: 'state',
          render: (v: LabelState) => LabelStateLabels[v]
        },
        {
          title: '是否显示',
          width: 80,
          align: 'center',
          dataIndex: 'isShow',
          render: (value) => (value ? '是' : '否')
          // render: (_, user) => (
          //   <Statistic prefix={user.emotion_emoji} value={user.emotion} />
          // )
        },
        {
          title: '操作',
          width: 120,
          dataIndex: 'actions',
          render: (_, settings, index) => (
            <Space direction="vertical">
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onEdit(settings, index)}
              >
                详情
              </Button>
              <Button
                size="small"
                type="text"
                block={true}
                icon={<Icons.EditOutlined />}
                onClick={() => props.onSetting(settings)}
              >
                游戏设置
              </Button>
              {/* <Button
                size="small"
                type="text"
                danger={true}
                block={true}
                icon={<Icons.DeleteOutlined />}
                onClick={() => props.onDelete(settings, index)}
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
