/**
 * @file App component
 * @author Surmon <https://github.com/surmon-china>
 */

import React, { useEffect, useMemo } from 'react'
import { onMounted } from 'veact'
import type { RouteObject } from 'react-router-dom'
import {
  RouterProvider,
  createHashRouter,
  createBrowserRouter,
  redirect,
  resolvePath
} from 'react-router-dom'
import { VITE_ENV, APP_PRIMARY_COLOR, ENABLED_HASH_ROUTER } from '@/config'
import { App as AntdAppContainer } from 'antd'
import { AntdConfigProvider } from '@/contexts/AntdConfig'
import { AdminProfileProvider } from '@/contexts/AdminProfile'
import { AxiosTopLoadingBar } from '@/components/common/AxiosTopLoadingBar'
import { useLocale } from '@/contexts/Locale'
import { useTheme } from '@/contexts/Theme'
import { nodepress } from '@/services/nodepress'
// import { routes } from './routes'
import { useAuthRoutes } from './enhancers/usePermission'
import { createRoutes } from './routes/routes'
import { flatten } from './routes/flats'

// MARK: WORKAROUND for demo site
// const router = ENABLED_HASH_ROUTER
//   ? createHashRouter(routes as RouteObject[])
//   : createBrowserRouter(routes as RouteObject[])

const RouterView = () => {
  const { pageRoutes } = useAuthRoutes()
  // const current = useLocation()

  const routes = createRoutes(pageRoutes)
  flatten(routes)

  const initRouter = ENABLED_HASH_ROUTER
    ? createHashRouter(routes as RouteObject[])
    : createBrowserRouter(routes as RouteObject[])
  // const initRouter = useMemo(
  //   () =>
  //     ENABLED_HASH_ROUTER
  //       ? createHashRouter(routes as RouteObject[])
  //       : createBrowserRouter(routes as RouteObject[]),
  //   [pageRoutes]
  // )

  // useEffect(() => {
  //   setTimeout(() => {
  //     debugger
  //     resolvePath(location.pathname)
  //   }, 10)
  // }, [pageRoutes])
  return <RouterProvider router={initRouter} />
}

export const App: React.FC = () => {
  const { theme } = useTheme()
  const { language } = useLocale()

  onMounted(() => {
    console.info('App is running.', VITE_ENV)
  })

  return (
    <AntdConfigProvider>
      <AntdAppContainer className="app-container">
        <div id="app" className="app" data-theme={theme} data-lang={language}>
          <AxiosTopLoadingBar
            axios={nodepress}
            color={APP_PRIMARY_COLOR}
            height={3}
            transitionTime={380}
            loaderSpeed={600}
            waitingTime={800}
          />
          <AdminProfileProvider>
            <RouterView />
          </AdminProfileProvider>
        </div>
      </AntdAppContainer>
    </AntdConfigProvider>
  )
}
