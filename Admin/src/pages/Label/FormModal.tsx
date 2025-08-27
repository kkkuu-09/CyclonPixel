import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio, Switch } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Settings } from '@/constants/settings'
import { ImageUploaderList } from '@/components/common/ImageUploaderList'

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
  initData: Settings | null
  onSubmit(tag: Settings): void
  onCancel(): void
}

export const FormModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<Settings>()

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
        <Form.Item name="LabelName" label="标签名称">
          <Input />
        </Form.Item>
        <Form.Item name="state" label="是否启用">
          <Radio.Group size="middle" defaultValue={1}>
            <Radio.Button value={1}>是</Radio.Button>
            <Radio.Button value={2}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="isShow" label="是否显示">
          <Radio.Group size="middle" defaultValue={1}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="sort" label="排序">
          <Input />
        </Form.Item>
        <Form.Item name="description" label="描述">
          <Input />
        </Form.Item>
        {/* <Form.Item name="default" label="是否默认">
          <Switch defaultChecked={false} />
        </Form.Item> */}
      </Form>
    </Modal>
  )
}
