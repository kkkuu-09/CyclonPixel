import { DefaultOptionType } from 'antd/es/select'
import { useState } from 'react'
import { onMounted } from 'veact'

type DefaultAllParams = {
  name?: string
  id: number
} & Record<any, any>
export function useOptionsByAll<T extends DefaultAllParams>(
  getAll: () => Promise<T[]>,
  key?: string
) {
  const [state, setState] = useState<DefaultOptionType[]>([])

  onMounted(() => {
    getAll().then((list) =>
      setState(list.map((i) => ({ label: i?.[key || ''] || i.name, value: i.id })))
    )
  })

  return state
}
