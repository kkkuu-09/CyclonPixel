import React, { useEffect } from 'react'
import {
  Form,
  Input,
  Modal,
  Divider,
  Select,
  Typography,
  Space,
  ModalProps,
  Radio,
  Image
} from 'antd'
import * as Icon from '@ant-design/icons'
import { FormKeyValueInput } from '@/components/common/FormKeyValueInput'
import { stringToYMD } from '@/transforms/date'
import { Promotion, PromotionTypes } from '@/constants/promotion'
import { getOptions } from '@/transforms/key-value'
import { useOptionsByDict } from '@/enhancers/useOptionsByDict'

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
  const poster = Form.useWatch('image', form)
  const logo = Form.useWatch('logo', form)
  const promptionTypeOptions = useOptionsByDict('PROMPTION_TYPE')
  const defaultTypes = [
    {
      value: 1,
      label: '默认类型'
    },
    {
      value: 2,
      label: '固定'
    },
    {
      value: 3,
      label: '推荐'
    },
    {
      value: 4,
      label: '热门'
    }
  ]

  const handleSubmit = async () => {
    try {
      // 验证表单字段并获取值
      const values = await form.validateFields()
      // 处理空值，将空字符串转换为 null
      const newValues: Promotion = Object.keys(values).reduce((acc: Partial<Promotion>, key) => {
        const typedKey = key as keyof Promotion
        acc[typedKey] = values[typedKey] === '' ? null : values[typedKey]
        return acc
      }, {} as Partial<Promotion>) as Promotion
      // 调用提交回调函数
      props.onSubmit(newValues)
    } catch (error) {
      // 处理表单验证错误
      console.error('表单验证失败:', error)
    }
  }
  useEffect(() => {
    form.resetFields()
    const initData = props.initData ?? DEFAULT_TAG_DATA
    form.setFieldsValue({
      ...initData,
      score: initData.score && initData.score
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
        <Form.Item name="desc" label="描述">
          <Input />
        </Form.Item>
        <Form.Item name="condiiton" label="副描述">
          <Input />
        </Form.Item>
        <Form.Item name="type" label="类型">
          <Select options={promptionTypeOptions} />
        </Form.Item>
        <Form.Item name="defaultType" label="默认类型">
          <Select options={defaultTypes} />
        </Form.Item>
        <Form.Item name="link" label="链接">
          <Input />
        </Form.Item>
        <Form.Item name="image" label="海报">
          <Input />
        </Form.Item>
        {poster && (
          <Form.Item label=" ">
            <Image src={poster} />
          </Form.Item>
        )}
        <Form.Item name="logo" label="logo">
          <Input />
        </Form.Item>
        {logo && (
          <Form.Item label=" ">
            <Image src={logo} />
          </Form.Item>
        )}
        <Form.Item name="precondition" label="条件">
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
        <Form.Item name="predicateAt" label="预计完成时间">
          <Input />
        </Form.Item>
        <Form.Item name="isActive" label="是否可用">
          <Radio.Group size="middle" defaultValue={true}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="experience" label="经验值">
          <Input />
        </Form.Item>
        <Form.Item name="showcondition" label="显示条件">
          <Input />
        </Form.Item>
        <Form.Item name="takeLimit" label="领取限制">
          <Input />
        </Form.Item>
        <Form.Item name="showLimit" label="显示限制">
          <Input />
        </Form.Item>
        <Form.Item name="refreshable" label="是否可刷新">
          <Radio.Group size="middle" defaultValue={true}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="refreshCycle" label="刷新周期">
          <Input />
        </Form.Item>
        <Form.Item name="needTake" label="是否需要领取">
          <Radio.Group size="middle" defaultValue={true}>
            <Radio.Button value={true}>是</Radio.Button>
            <Radio.Button value={false}>否</Radio.Button>
          </Radio.Group>
        </Form.Item>
        <Form.Item name="takeExpire" label="领取过期时间">
          <Input />
        </Form.Item>
        <Form.Item name="startTime" label="开始时间">
          <Input />
        </Form.Item>
        <Form.Item name="endTime" label="结束时间">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}
