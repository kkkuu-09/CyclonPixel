import { APP_PRIMARY_COLOR } from '@/config'
import type { ChartOptions } from '.'

export interface EchartTreeItem {
  name: string
}

export interface EchartTree extends EchartTreeItem {
  children: EchartTree[]
}

export interface ChartOptionsConfig {
  // categoryData: string[]
  treeData: EchartTree

  dataZoom?: boolean
  startValue?: string
  endValue?: string
  xLabelFormatter?(value: string, index: number): string
  tooltipLabelFormatter?(params: any): string
}

export const getTreeChartConfig = (config: ChartOptionsConfig): ChartOptions => ({
  title: {
    show: false
  },
  calculable: false,
  tooltip: {
    trigger: 'item',
    triggerOn: 'mousemove'
  },
  series: [
    {
      name: '树图',
      type: 'tree',
      initialTreeDepth: 10, // 展示的层数(从0开始)
      // 排列方式，横向、纵向
      orient: 'vertical',
      left: '2%',
      right: '2%',
      top: '12%',
      bottom: '12%',
      // 图形形状
      symbol: 'circle',
      // 尺寸大小
      symbolSize: 50,

      lineStyle: {
        // 正常情况显示
        color: '#999'
        // width: 1
      },
      data: [config.treeData]
    }
  ]
})
