import { useNavigate, useParams } from '@tanstack/react-router'
import { format } from 'date-fns'
import { BarChart3Icon, TrendingUpIcon, UserIcon } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { DeleteAlertDialog } from '@/components/delete-alert-dialog'
import { AlertDialogDescription } from '@/components/ui/alert-dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDeletePatient } from '@/hooks/http/patients/use-delete-patient'
import { useGetPatient } from '@/hooks/http/patients/use-get-patient'
import { usePatientCurrentTab } from '@/hooks/use-patient-current-tab'
import { PatientDetailsTab } from './patient-details-tab'
import { PatientEvolutionTab } from './patient-evolution-tab'
import { PatientPerformanceTab } from './patient-performance-tab'
import { PatientSettingsDropdown } from './patient-settings-dropdown'

export function PatientDetails() {
  const { patientId } = useParams({ from: '/_app/patients/$patientId/' })
  const [isDeletePatientDialogOpen, setIsDeletePatientDialogOpen] =
    useState(false)
  const navigate = useNavigate()
  const { filters, setFilters } = usePatientCurrentTab()

  const {
    data: { patient },
  } = useGetPatient({ patientId })

  const deletePatientMutation = useDeletePatient()

  async function handleDeletePatient() {
    await deletePatientMutation.mutateAsync({ patientId: patient.id })

    toast.success('Paciente excluído com sucesso')
    navigate({ to: '/patients' })
  }

  return (
    <>
      <DeleteAlertDialog
        open={isDeletePatientDialogOpen}
        onConfirm={handleDeletePatient}
        onCancel={() => setIsDeletePatientDialogOpen(false)}
      >
        <AlertDialogDescription>
          Ao continuar, você apagará todos as informações do paciente{' '}
          <span className="text-foreground font-medium">{patient.name}</span>.
        </AlertDialogDescription>
      </DeleteAlertDialog>

      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="flex items-center gap-x-3">
            <div className="size-12 grid place-items-center ring text-primary rounded-md text-xl font-semibold bg-primary/10 ring-primary">
              {patient.name[0].toUpperCase()}
            </div>

            <div>
              <p className="text-xl font-semibold">{patient.name}</p>

              <p className="text-sm text-muted-foreground">
                Acompanhamento desde{' '}
                {format(patient.createdAt, `dd 'de' MMMM 'de' yyyy`)}.
              </p>
            </div>
          </div>

          <PatientSettingsDropdown
            onDelete={() => setIsDeletePatientDialogOpen(true)}
          />
        </div>

        <Tabs
          value={
            filters.tab === 'performace'
              ? 'patient-performance'
              : filters.tab === 'evolution'
                ? 'patient-evolution'
                : 'patient-details'
          }
          onValueChange={(value) => {
            setFilters({
              tab:
                value === 'patient-performance'
                  ? 'performace'
                  : value === 'patient-evolution'
                    ? 'evolution'
                    : 'info',
            })
          }}
        >
          <TabsList variant="line">
            <TabsTrigger
              value="patient-details"
              className="data-active:text-primary hover:text-primary/80 after:bg-primary"
            >
              <UserIcon />
              <span>Informações gerais</span>
            </TabsTrigger>
            <TabsTrigger
              value="patient-performance"
              className="data-active:text-primary hover:text-primary/80 after:bg-primary"
            >
              <BarChart3Icon />
              <span>Desempenho individual</span>
            </TabsTrigger>
            <TabsTrigger
              value="patient-evolution"
              className="data-active:text-primary hover:text-primary/80 after:bg-primary"
            >
              <TrendingUpIcon />
              <span>Evolução do paciente</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patient-details" className="space-y-10 pt-2">
            <PatientDetailsTab patient={patient} />
          </TabsContent>

          <TabsContent value="patient-performance" className="pt-2">
            <PatientPerformanceTab patientId={patientId} />
          </TabsContent>

          <TabsContent value="patient-evolution" className="pt-2">
            <PatientEvolutionTab patientId={patientId} />
          </TabsContent>
        </Tabs>
      </section>
    </>
  )
}
