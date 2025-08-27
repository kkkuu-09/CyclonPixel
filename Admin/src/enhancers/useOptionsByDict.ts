import { getDictOptions } from '@/apis/dictionary'
import { DefaultOptionType } from 'antd/es/select'
import { useState } from 'react'
import { onMounted } from 'veact'

type DictStorage = {
  [key: string]: DefaultOptionType[]
}
const storage: DictStorage = {}

export function useOptionsByDict(key: string) {
  const [state, setState] = useState<DictStorage>(storage)

  const setStorage = (options: DefaultOptionType[]) => {
    storage[key] = options
    setState({ ...storage })
  }

  onMounted(() => {
    if (!storage[key]) {
      // 防止重复请求
      storage[key] = []

      getDictOptions(key).then((options) => setStorage(options))
    }
  })

  return state[key] || []
}
