import { createFileRoute, Outlet, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { Sidebar } from './-components/sidebar'

export const Route = createFileRoute('/_app')({
  component: RouteComponent,
})

function RouteComponent() {
  const { token } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) {
      navigate({ to: '/sign-in' })
    }
  }, [token, navigate])

  return (
    <>
      <Sidebar />
      <div className="w-full lg:ml-72 lg:max-w-[calc(100%-18rem)]">
        <main className="mx-auto max-w-5xl px-4 py-6 lg:px-0">
          <Outlet />
        </main>
      </div>
    </>
  )
}
