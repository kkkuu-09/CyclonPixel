import React, { useEffect, useState } from 'react'
import {
  Form,
  Input,
  Modal,
  Divider,
  Typography,
  Space,
  ModalProps,
  Radio,
  Switch,
  Table,
  Button,
  InputNumber
} from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Settings } from '@/constants/settings'
import { ImageUploaderList } from '@/components/common/ImageUploaderList'
import { useLoading } from 'veact-use'
import { GeneralPaginateQueryParams, ResponsePaginationData } from '@/constants/nodepress'
import { useShallowReactive } from 'veact'
import { Label } from '@/constants/label'
import { getLabelGames, updateLabelGame } from '@/apis/label'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Settings> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: number | null
  onSubmit(tag: Settings): void
  onCancel(): void
}

export const TagsModal: React.FC<FormModalProps> = (props) => {
  const fetching = useLoading()
  const table = useShallowReactive<ResponsePaginationData<any>>({
    data: []
    // pagination: void 0
  })

  const fetchList = (params?: GeneralPaginateQueryParams) => {
    const getParams = {
      ...params,
      labelId: props.initData as number
    }

    fetching.promise(getLabelGames(getParams)).then((response) => {
      table.data = response
      // table.pagination = response.pagination
      scrollTo(document.body)
    })
  }

  useEffect(() => {
    if (props.initData !== null) {
      fetchList()
    }
  }, [props.initData])

  return (
    <Modal
      width={props.width}
      centered={true}
      forceRender={true}
      title={props.title}
      confirmLoading={props.submitting}
      open={props.open}
      onCancel={props.onCancel}
      onOk={props.onCancel}
      // onOk={handleSubmit}
      okText="确认"
    >
      <Table<any>
        rowKey="id"
        loading={fetching.state.value}
        dataSource={table.data}
        // pagination={{
        //   pageSizeOptions: ['10', '20', '50'],
        //   current: table.pagination?.pageNum,
        //   pageSize: table.pagination?.pageSize,
        //   total: table.pagination?.total,
        //   showSizeChanger: true,
        //   onChange: (pageNum, pageSize) => fetchList({ pageNum, pageSize })
        // }}
        columns={[
          {
            title: 'ID',
            width: 40,
            dataIndex: 'gameId'
          },
          {
            title: '游戏名称',
            width: 60,
            align: 'center',
            dataIndex: 'gameName'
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
            title: '描述',
            width: 60,
            align: 'center',
            ellipsis: true,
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
            width: 150,
            align: 'center',
            dataIndex: 'displayOrder',
            render: (value, item, index) => {
              return (
                <Space>
                  <InputNumber
                    value={value}
                    onInput={(value) => {
                      table.data[index].displayOrder = value
                      table.data = [...table.data]
                    }}
                  />
                  <Button
                    size="small"
                    type="text"
                    block={true}
                    onClick={() =>
                      updateLabelGame({
                        gameId: item.gameId,
                        // LabelId: item.LabelId,
                        labelId: item.LabelId,
                        gameLabelId: item.gameLabelId,
                        displayOrder: Number(item.displayOrder)
                      })
                    }
                  >
                    保存
                  </Button>
                </Space>
              )
            }
          }
          // {
          //   title: '状态',
          //   width: 60,
          //   align: 'center',
          //   dataIndex: 'state',
          //   render: (v: LabelState) => LabelStateLabels[v]
          // },
          // {
          //   title: '操作',
          //   width: 120,
          //   dataIndex: 'actions',
          //   render: (_, settings, index) => (
          //     <Space direction="vertical">
          //       <Button
          //         size="small"
          //         type="text"
          //         block={true}
          //         // onClick={() => props.onEdit(settings, index)}
          //       >
          //         详情
          //       </Button>
          //       {/* <Button
          //       size="small"
          //       type="text"
          //       danger={true}
          //       block={true}
          //       icon={<Icons.DeleteOutlined />}
          //       onClick={() => props.onDelete(settings, index)}
          //     >
          //       删除
          //     </Button> */}
          //     </Space>
          //   )
          // }
        ]}
      />
    </Modal>
  )
}
