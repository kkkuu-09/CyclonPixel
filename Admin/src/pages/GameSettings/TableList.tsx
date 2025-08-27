import React from 'react'
import { Table, Button, Typography, Popover, Space, Statistic } from 'antd'
import * as Icons from '@ant-design/icons'
import { Pagination } from '@/constants/nodepress'
import { Settings, SettingsType, SettingsTypeLabels } from '@/constants/settings'

import styles from './style.module.less'
import { Link } from 'react-router-dom'
import { RoutesKey, RoutesPath } from '@/routes'
import { MarkedState, YNStates } from '@/constants/account'
import {
  GameSettingTypeLabels,
  GameSettingTypes,
  GameState,
  GameStateLabels
} from '@/constants/gameSettings'

export interface TableListProps {
  loading: boolean
  data: Settings[]
  pagination?: Pagination
  selectedIds: number[]
  onSelect(ids: any[]): void
  onPaginate(page: number, pageSize?: number): void
  onEdit(settings: Settings, index: number): void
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
          title: '图标',
          width: 80,
          align: 'center',
          dataIndex: 'icon',
          render: (url) => {
            return <img src={url} style={{ width: '80px', height: '80px' }}></img>
          }
        },
        {
          title: '游戏名称',
          width: 60,
          align: 'center',
          dataIndex: 'gameName'
        },
        {
          title: '描述',
          width: 60,
          ellipsis: true,
          align: 'center',
          dataIndex: 'description'
        },
        {
          title: '链接',
          width: 60,
          align: 'center',
          dataIndex: 'link'
        },
        // {
        //   title: '是否默认',
        //   width: 60,
        //   align: 'center',
        //   dataIndex: 'default',
        //   render: (text: boolean) => (text ? '是' : '否')
        // },
        {
          title: '类型',
          width: 60,
          align: 'center',
          dataIndex: 'type',
          render: (v: GameSettingTypes) => GameSettingTypeLabels[v]
        },
        {
          title: '状态',
          width: 60,
          align: 'center',
          dataIndex: 'state',
          render: (v: GameState) => GameStateLabels[v]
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
