import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Promotion } from '@/constants/promotion'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Promotion> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: Promotion | null
  onSubmit(tag: Promotion): void
  onCancel(): void
}

export const FormModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<Promotion>()

  const handleSubmit = () => {
    form
      .validateFields()
      .then((values) => props.onSubmit({ ...values, score: values.score * 100 }))
  }

  useEffect(() => {
    form.resetFields()
    const initData = props.initData ?? DEFAULT_TAG_DATA
    form.setFieldsValue({
      ...initData,
      score: initData.score && initData.score / 100
    })
  }, [props.initData, props.open])

  return (
    <Modal
      width={props.width}
      centered={true}
      forceRender={true}
      title={props.title}
      confirmLoading={props.submitting}
      open={props.open}
      onCancel={props.onCancel}
      onOk={handleSubmit}
      okText="提交"
    >
      <Form {...formLayout} colon={false} form={form}>
        {props.initData && (
          <>
            <Form.Item label="ID">
              <Typography.Text copyable={true}>{props.initData?.id}</Typography.Text>
            </Form.Item>
            <Form.Item label="创建于">{stringToYMD(props.initData?.createdAt || '')}</Form.Item>
            <Form.Item label="最后修改于">
              {stringToYMD(props.initData?.updatedAt || '')}
            </Form.Item>
          </>
        )}
        <Form.Item name="name" required label="任务名">
          <Input />
        </Form.Item>
        <Form.Item name="type" label="类型">
          <Input />
        </Form.Item>
        <Form.Item name="link" label="链接">
          <Input />
        </Form.Item>
        <Form.Item name="condiiton" label="条件">
          <Input />
        </Form.Item>
        <Form.Item name="score" required label="每次完成收益">
          <Input type="number" />
        </Form.Item>
        <Form.Item name="currency" label="收益种类">
          <Input />
        </Form.Item>
        <Form.Item name="currencyId" label="收益Id">
          <Input />
        </Form.Item>
        <Form.Item name="network" label="收益网络">
          <Input />
        </Form.Item>
        <Form.Item name="maxTimes" required label="每人最大完成次数">
          <Input type="number" />
        </Form.Item>
        <Form.Item name="isActive" label="是否可用">
          <Radio.Group size="middle" defaultValue={true}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
