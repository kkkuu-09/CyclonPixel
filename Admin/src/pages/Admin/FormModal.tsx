import React, { useEffect } from 'react'
import { Form, Input, Modal, Divider, Typography, Space, ModalProps, Radio, Select } from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Admin } from '@/constants/admin'
import { useOptionsByAll } from '@/enhancers/useOptionsByAll'
import { getAllAdminRoles } from '@/apis/adminRole'

const formLayout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 18 }
}

const DEFAULT_TAG_DATA: Partial<Admin> = {}

export interface FormModalProps {
  width?: ModalProps['width']
  title: string
  open: boolean
  submitting: boolean
  initData: Admin | null
  onSubmit(tag: Admin): void
  onCancel(): void
}

export const FormModal: React.FC<FormModalProps> = (props) => {
  const [form] = Form.useForm<Admin>()

  const roleOptions = useOptionsByAll(getAllAdminRoles)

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
        <Form.Item name="username" required label="登录名">
          <Input prefix={<Icon.UserOutlined />} />
        </Form.Item>
        <Form.Item name="name" label="昵称">
          <Input />
        </Form.Item>
        <Form.Item name="roleId" label="角色">
          <Select options={roleOptions} />
        </Form.Item>
        {!props.initData && (
          <Form.Item required name="password" label="密码">
            <Input type="password" />
          </Form.Item>
        )}
        {/* <Form.Item name="isActive" label="是否可用">
          <Radio.Group size="middle" defaultValue={true}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item> */}
      </Form>
    </Modal>
  )
}
