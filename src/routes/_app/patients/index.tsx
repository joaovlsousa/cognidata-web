import { createFileRoute, Link } from '@tanstack/react-router'
import { DownloadIcon, Trash2Icon, UserPlusIcon } from 'lucide-react'
import { Suspense, useState } from 'react'
import { toast } from 'sonner'
import { DeleteAlertDialog } from '@/components/delete-alert-dialog'
import { AlertDialogDescription } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { useDeletePatientsByIdList } from '@/hooks/http/patients/use-delete-patients-by-id-list'
import { usePatientsToDelete } from '@/hooks/use-patients-to-delete'
import { AppHeader } from '../-components/app-header'
import { MetadataSection } from '../-components/metadata-section'
import { PatientsPopoverFilters } from './-components/patients-popover-filters'
import { PatientsTable } from './-components/patients-table'
import { PatientsTablePagination } from './-components/patients-table-pagination'
import { PatientsTablePaginationDisabled } from './-components/patients-table-pagination-disabled'
import { PatientsTableSkeleton } from './-components/patients-table-skeleton'

export const Route = createFileRoute('/_app/patients/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [isDeleteAlertDialogOpen, setIsDeleteAlertDialogOpen] = useState(false)

  const patientsIds = usePatientsToDelete((state) => state.patientsIds)
  const clear = usePatientsToDelete((state) => state.clear)

  const deletePatientsByIdListMutation = useDeletePatientsByIdList()

  async function handleDeletePatients() {
    await deletePatientsByIdListMutation.mutateAsync({
      patientsIds: Array.from(patientsIds),
    })

    setIsDeleteAlertDialogOpen(false)
    toast.success('Pacientes excluídos com sucesso')
    clear()
  }

  return (
    <>
      <DeleteAlertDialog
        open={isDeleteAlertDialogOpen}
        onConfirm={handleDeletePatients}
        onCancel={() => setIsDeleteAlertDialogOpen(false)}
      >
        <AlertDialogDescription>
          Ao continuar, você apagará todos os dados de{' '}
          <span className="text-foreground font-medium">
            {patientsIds.size}
          </span>{' '}
          pacientes.
        </AlertDialogDescription>
      </DeleteAlertDialog>

      <div className="flex flex-col gap-10">
        <AppHeader
          title="Pacientes"
          description="Gerencie cadastros, acompanhe histórico clínico e vizualize sinais de
          atenção."
        />

        <MetadataSection className="order-4 grid-cols-1 gap-6 md:order-0 md:grid-cols-3 md:gap-10" />

        <section className="order-2 flex w-full flex-col items-stretch gap-3 md:order-0 md:w-auto md:flex-row md:items-center md:gap-x-6 md:gap-y-0">
          <Link to="/patients/new" className="w-full md:w-auto">
            <Button type="button" size="lg" className="w-full px-6 md:w-auto">
              <UserPlusIcon />
              <span>Novo paciente</span>
            </Button>
          </Link>

          <Link to="/patients/import" className="w-full md:w-auto">
            <Button
              type="button"
              size="lg"
              variant="outline"
              className="w-full px-6 md:w-auto"
            >
              <DownloadIcon />
              <span>Importar</span>
            </Button>
          </Link>

          <PatientsPopoverFilters />

          {patientsIds.size > 0 && (
            <Button
              type="button"
              size="lg"
              variant="destructive"
              className="w-full px-6 md:w-auto"
              onClick={() => setIsDeleteAlertDialogOpen(true)}
            >
              <Trash2Icon />
              <span>Excluir selecionados</span>
            </Button>
          )}
        </section>

        <section className="order-3 rounded-xl border shadow-md md:order-0">
          <div className="w-full overflow-x-auto lg:overflow-x-visible">
            <div className="min-w-215 lg:min-w-0">
              <Suspense
                fallback={
                  <>
                    <PatientsTablePaginationDisabled />
                    <PatientsTableSkeleton />
                  </>
                }
              >
                <PatientsTablePagination />

                <PatientsTable />
              </Suspense>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
