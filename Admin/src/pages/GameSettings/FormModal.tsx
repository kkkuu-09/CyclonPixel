import React, { useEffect } from 'react'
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
  Select
} from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Settings } from '@/constants/settings'
import { ImageUploaderList } from '@/components/common/ImageUploaderList'
import { ImageUploader } from '@/components/common/ImageUploader'
import { GameSettingTypeLabels, GameState, GameStateLabels } from '@/constants/gameSettings'
import { useOptionsByAll } from '@/enhancers/useOptionsByAll'
import { getAllLabel } from '@/apis/label'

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
    form
      .validateFields()
      .then(({ _tagId, ...data }) =>
        props.onSubmit({ ...data, tagId: _tagId?.join?.(',') || '' })
      )
  }
  const labelOptions = useOptionsByAll(getAllLabel, 'LabelName')

  useEffect(() => {
    form.resetFields()
    form.setFieldsValue({ ...props.initData, _tagId: props.initData?.tagId?.split(',') })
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
        {/* <Form.Item name="key" required label="关键词">
          <Input readOnly={!!props.initData} />
        </Form.Item> */}
        <Form.Item name="gameName" label="游戏名称">
          <Input />
        </Form.Item>
        <Form.Item name="type" label="类型">
          <Radio.Group size="middle" defaultValue={1}>
            {Object.entries(GameSettingTypeLabels).map(([value, label]) => {
              return (
                <Radio.Button key={value} value={Number(value)}>
                  {label}
                </Radio.Button>
              )
            })}
          </Radio.Group>
        </Form.Item>
        <Form.Item name="state" label="状态">
          <Radio.Group size="middle" defaultValue={1}>
            {Object.entries(GameStateLabels)
              .filter(([value]) => Number(value) !== GameState.Deleted)
              .map(([value, label]) => {
                return (
                  <Radio.Button key={value} value={Number(value)}>
                    {label}
                  </Radio.Button>
                )
              })}
          </Radio.Group>
        </Form.Item>
        <Form.Item label="图片上传" name="icon">
          <ImageUploader directory="value" />
        </Form.Item>
        <Form.Item name="description" label="描述">
          <Input />
        </Form.Item>
        <Form.Item name="link" label="链接">
          <Input />
        </Form.Item>
        <Form.Item name="_tagId" label="标签">
          <Select mode="multiple" options={labelOptions} />
        </Form.Item>
        {/* <Form.Item name="default" label="是否默认">
          <Switch defaultChecked={false} />
        </Form.Item> */}
      </Form>
    </Modal>
  )
}
