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
    <div className="space-y-10">
      <AppHeader
        title="Aplicações"
        description="Acompanhe as aplicações realizadas e o desempenho dos pacientes."
      />

      <MetadataSection />

      <section className="rounded-xl border shadow-md">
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
      </section>
    </div>
  )
}
