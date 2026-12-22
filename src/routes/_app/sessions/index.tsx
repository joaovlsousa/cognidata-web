import { createFileRoute } from '@tanstack/react-router'
import { Suspense } from 'react'
import { AppHeader } from '../-components/app-header'
import { MetadataSection } from '../-components/metadata-section'
import { SessionsTable } from './-components/sessions-table'
import { SessionsTablePagination } from './-components/sessions-table-pagination'
import { SessionsTablePaginationDisabled } from './-components/sessions-table-pagination-disabled'
import { SessionsTableSkeleton } from './-components/sessions-table-skeleton'

export const Route = createFileRoute('/_app/sessions/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex flex-col gap-10">
      <AppHeader
        title="Aplicações"
        description="Acompanhe as aplicações realizadas e o desempenho dos pacientes."
      />

      <MetadataSection className="order-3 grid-cols-1 gap-6 md:order-none md:grid-cols-3 md:gap-10" />

      <section className="order-2 rounded-xl border shadow-md md:order-none">
        <div className="w-full overflow-x-auto">
          <div className="min-w-[1120px]">
            <Suspense
              fallback={
                <>
                  <SessionsTablePaginationDisabled />
                  <SessionsTableSkeleton />
                </>
              }
            >
              <SessionsTablePagination />
              <SessionsTable />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  )
}
