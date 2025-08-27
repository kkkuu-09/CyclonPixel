import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio, Switch } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Withdraw } from '@/constants/withdraw'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Withdraw> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: Partial<Withdraw> | null
  onSubmit(tag: Withdraw): void
  onCancel(): void
}

export const FormModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<Withdraw>()

  const handleSubmit = () => {
    form.validateFields().then(props.onSubmit)
  }

  useEffect(() => {
    form.resetFields()
    form.setFieldsValue(props.initData ?? DEFAULT_TAG_DATA)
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
            {/* <Form.Item label="ID">
              <Typography.Text copyable={true}>{props.initData?.id}</Typography.Text>
            </Form.Item> */}
            <Form.Item label="currency">{props.initData?.currency}</Form.Item>
            <Form.Item label="currencyId">{props.initData?.currencyId}</Form.Item>
            <Form.Item label="rate">{props.initData?.network}</Form.Item>
            <Form.Item label="pair">{props.initData?.pair}</Form.Item>
            <Form.Item label="rate">{props.initData?.rate}</Form.Item>
            <Form.Item label="remark">{props.initData?.remark}</Form.Item>
            <Form.Item label="创建于">{stringToYMD(props.initData?.createdAt || '')}</Form.Item>
            <Form.Item label="最后修改于">
              {stringToYMD(props.initData?.updatedAt || '')}
            </Form.Item>
          </>
        )}
        <Form.Item name="withdrawId" hidden>
          <Input />
        </Form.Item>
        <Form.Item
          name="status"
          rules={[{ required: true, message: '请确认审核结果' }]}
          label="审核结果"
        >
          <Radio.Group size="middle">
            <Radio.Button value={1}>通过</Radio.Button>
            <Radio.Button value={3}>拒绝</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="auditRemark" label="审核备注">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}
