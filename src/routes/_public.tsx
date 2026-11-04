import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Footer } from './_public/-components/footer'
import { Header } from './_public/-components/header'

export const Route = createFileRoute('/_public')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <Header />

      <div className="flex flex-col min-h-[calc(100vh-4.5rem)] mt-18 bg-linear-to-b from-primary/5">
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-0">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  )
}
