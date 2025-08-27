import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Account } from '@/constants/account'
import { AccountChangeDTO } from '@/apis/account'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Account> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: Account | null
  onSubmit(tag: AccountChangeDTO): void
  onCancel(): void
}

export const RechargeModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<AccountChangeDTO>()

  const handleSubmit = () => {
    form
      .validateFields()
      .then((data) =>
        props.onSubmit({ userId: Number(data.userId), total: Number(data.total) * 100 })
      )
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
        <Form.Item name="userId" label="用户id">
          <Input type="number" />
        </Form.Item>
        <Form.Item name="total" label="充值金额">
          <Input type="number" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
