import React, { useMemo } from 'react'
import { Outlet, useRoutes } from 'react-router-dom'

import { AppAuth } from '@/components/AppAuth'
import { AppLayout } from '@/components/AppLayout'
import { HelloPage } from '@/pages/Hello'
import { NotFoundPage } from '@/pages/NotFound'

import { pageRoutes } from './pages'
import { RoutesKey } from './keys'
import { RouteObject } from '.'
import { CheckingLayout } from '@/components/CheckingLayout'

// export const routes: RouteObject[] = [GetPromotionTakesParams
//   {
//     id: RoutesKey.Hello,
//     path: '/hello',
//     element: <HelloPage />
//   },
//   {
//     path: '/',
//     children: pageRoutes,
//     element: (
//       <AppAuth>
//         <AppLayout>
//           <Outlet />
//         </AppLayout>
//       </AppAuth>
//     )
//   },
//   {
//     path: '*',
//     element: <NotFoundPage />
//   }
// ]

export const createRoutes = (pages: RouteObject[]): RouteObject[] => [
  {
    id: RoutesKey.Hello,
    path: '/hello',
    element: <HelloPage />
  },
  {
    path: '/',
    children: pages,
    element: (
      <AppAuth>
        <AppLayout>
          <Outlet />
        </AppLayout>
      </AppAuth>
    )
  },
  {
    path: '*',
    element: (
      <AppAuth>
        <CheckingLayout>
          <NotFoundPage />
        </CheckingLayout>
      </AppAuth>
    )
    // element: <NotFoundPage />
  }
]
