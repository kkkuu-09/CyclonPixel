/**
 * @desc General loading state hook based on react
 * @author Surmon <https://github.com/surmon-china>
 */

import { useAdminProfile } from '@/contexts/AdminProfile'
import { useEffect, useMemo, useState } from 'react'
import { pageRoutes as pages } from '@/routes/pages'
import { RouteObject } from '@/routes'
import { createRoutes } from '@/routes/routes'

function matchesGlob(pattern: string, str: string) {
  // 将glob模式转换为正则表达式
  const regex = pattern
    .split('/')
    .map(
      (segment) =>
        segment
          .replace(/\./g, '\\.') // 转义点
          .replace(/\*/g, '.*') // 星号匹配任意字符串
      // .replace(/\?[^]/g, '.[^/]*') // 问号匹配任意单个字符，方括号匹配指定范围
    )
    .join('/')
  return new RegExp(`^${regex}$`).test(str)
}

const authRoutes = (routes: RouteObject[], permissions: string[]): RouteObject[] => {
  return routes
    .filter(
      (route) =>
        route.noAuth || permissions.some((authPath) => matchesGlob(authPath, route.path || ''))
    )
    .map((route) => ({
      ...route,
      children: route?.children ? authRoutes(route.children, permissions) : undefined
    }))
}

export const useAuthRoutes = () => {
  const adminProfile = useAdminProfile()
  const [pageRoutes, setPageRoutes] = useState([...pages])

  useEffect(() => {
    setTimeout(() => {
      if (!adminProfile.loading && adminProfile.data) {
        setPageRoutes(
          authRoutes(
            pages,
            (adminProfile?.data?.permissions || '').split(',').map((i) => i.trim())
          )
        )
      } else {
        setPageRoutes(authRoutes(pages, []))
      }
    })
  }, [adminProfile.data?.permissions])

  return {
    pageRoutes
  }
}

// export const useAuthRoutes = () => {
//   const { routes } = usePageRoutes()

// }
