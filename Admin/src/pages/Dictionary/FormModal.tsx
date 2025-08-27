import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio, Switch } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Dictionary } from '@/constants/dictionary'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Dictionary> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: Dictionary | null
  onSubmit(tag: Dictionary): void
  onCancel(): void
}

export const FormModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<Dictionary>()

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
            <Form.Item label="ID">
              <Typography.Text copyable={true}>{props.initData?.id}</Typography.Text>
            </Form.Item>
            <Form.Item label="创建于">{stringToYMD(props.initData?.createdAt || '')}</Form.Item>
            <Form.Item label="最后修改于">
              {stringToYMD(props.initData?.updatedAt || '')}
            </Form.Item>
          </>
        )}
        <Form.Item name="key" required label="关键词">
          <Input readOnly={!!props.initData} />
        </Form.Item>
        <Form.Item name="type" label="类型">
          <Radio.Group size="middle" defaultValue={1}>
            <Radio.Button value={1}>文本</Radio.Button>
            <Radio.Button value={2}>JSON</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="relevanceId" label="关联Id">
          <Input />
        </Form.Item>
        <Form.Item name="sort" label="排序">
          <Input />
        </Form.Item>
        <Form.Item name="remark" label="备注">
          <Input />
        </Form.Item>
        <Form.Item name="default" label="是否默认">
          <Switch defaultChecked={false} />
        </Form.Item>
        <Form.Item name="value" label="值">
          <Input.TextArea />
        </Form.Item>
      </Form>
    </Modal>
  )
}
