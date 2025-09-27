import { Loading } from 'core/components/loading'
import { lazy, Suspense, useMemo } from 'react'
import { Route, Routes } from 'react-router-dom'

export const AppRouterProvider: React.FC = () => {
  const modules = useMemo(() => {
    return {
      Dashboard: lazy(() => import('modules/dashboard')),
      Chat: lazy(() => import('modules/chat')),
      Documents: lazy(() => import('modules/documents')),
      Databases: lazy(() => import('modules/databases')),
      Connections: lazy(() => import('modules/connections')),
    }
  }, [])

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Suspense fallback={<Loading />}>
            <modules.Dashboard />
          </Suspense>
        }
      />

      <Route
        path="/chat"
        element={
          <Suspense fallback={<Loading />}>
            <modules.Chat />
          </Suspense>
        }
      />

      <Route
        path="/documents/*"
        element={
          <Suspense fallback={<Loading />}>
            <modules.Documents />
          </Suspense>
        }
      />

      <Route
        path="/databases/*"
        element={
          <Suspense fallback={<Loading />}>
            <modules.Databases />
          </Suspense>
        }
      />

      <Route
        path="/connections/*"
        element={
          <Suspense fallback={<Loading />}>
            <modules.Connections />
          </Suspense>
        }
      />
    </Routes>
  )
}
