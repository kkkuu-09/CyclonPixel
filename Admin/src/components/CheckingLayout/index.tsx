/**
 * @desc App page layout
 * @author Surmon <https://github.com/surmon-china>
 */

import React from 'react'
import { onMounted } from 'veact'
import * as Icons from '@ant-design/icons'
import { useAdminProfile } from '@/contexts/AdminProfile'

export const CheckingLayout: React.FC<React.PropsWithChildren> = (props) => {
  const adminProfile = useAdminProfile()

  onMounted(() => {
    adminProfile.refresh()
  })

  return <div>{props?.children}</div>
}
