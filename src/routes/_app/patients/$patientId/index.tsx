import { createFileRoute } from '@tanstack/react-router'
import { Suspense } from 'react'
import { PatientDetails } from './-components/patient-details'
import { PatientDetailsSkeleton } from './-components/patient-details-skeleton'

export const Route = createFileRoute('/_app/patients/$patientId/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <Suspense fallback={<PatientDetailsSkeleton />}>
        <PatientDetails />
      </Suspense>
    </div>
  )
}
