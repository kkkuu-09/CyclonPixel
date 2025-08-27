import dayjs from 'dayjs'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Card, Divider, Modal, Result, Space } from 'antd'
import { APP_PRIMARY_COLOR } from '@/config'
import { StatisticsCalendarItem } from '@/apis/system'
import { ECharts, ChartRef, ChartOptions } from '@/components/common/Echarts'
import { getBarChartConfig } from '@/components/common/Echarts/config.bar'
import { UserTree } from '@/constants/user'
import { getInviteTree } from '@/apis/user'
import { useLoading } from '@/enhancers/useLoading'
import { getTreeChartConfig } from '@/components/common/Echarts/config.tree'

const DATE_DATE_KEY_FORMAT = 'YYYY-MM-DD'
const CHART_DATE_KEY_FORMAT = 'YYYY/MM/DD'

export interface CalendarCardProps extends React.PropsWithChildren {
  userId: number | undefined
  loading: boolean
  height: number
  data: UserTree | null
}

export const InviteCard: React.FC<CalendarCardProps> = (props) => {
  const chartRef = useRef<ChartRef>(null)

  const chartData = useMemo(() => {
    if (!props.data) {
      return null
    }

    const origin = JSON.parse(JSON.stringify(props.data))

    const stash = [origin]
    while (stash.length) {
      const item = stash.pop()
      item.name = item.username
      if (item.id === props.userId) {
        item.itemStyle = {
          color: 'rgb(0, 136, 245)'
        }
      }
      stash.push(...item.children)
    }

    return origin
  }, [props.data])

  const chartConfig = useMemo<ChartOptions>(() => {
    return getTreeChartConfig({
      dataZoom: true,
      treeData: chartData
    })
  }, [chartData])

  return (
    <Card bordered={false} loading={props.loading}>
      {props.data ? (
        <ECharts
          ref={chartRef}
          options={chartConfig}
          style={{ width: '100%', height: props.height }}
        />
      ) : (
        <Result status="info" title="没有被邀请人" />
      )}
    </Card>
  )
}

export interface FormModalProps {
  title: string
  width: number
  userId: number | undefined
  open: boolean
  onClose(): void
}

export const InviteModal: React.FC<FormModalProps> = (props) => {
  const [tree, setTree] = useState<UserTree | null>(null)
  const { state, start, stop } = useLoading()

  useEffect(() => {
    if (!props.userId) {
      return
    }
    start()
    getInviteTree(props.userId).then((tree) => {
      setTree(tree)
      stop()
    })
  }, [props.userId])

  return (
    <Modal
      width={props.width}
      centered={true}
      forceRender={true}
      title={props.title}
      open={props.open}
      onClose={props.onClose}
      onCancel={props.onClose}
      onOk={props.onClose}
      okText="确定"
    >
      <InviteCard userId={props.userId} loading={state} height={600} data={tree} />
    </Modal>
  )
}
