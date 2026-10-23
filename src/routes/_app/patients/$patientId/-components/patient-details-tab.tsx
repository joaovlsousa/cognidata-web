import { GraduationCapIcon, HospitalIcon, UserIcon } from 'lucide-react'
import type { GetPatientResponse } from '@/http/patients/get-patient'
import { getDetailsFromPatient } from '../-data/get-details-from-patient'
import { PatientDetailsCard } from './patient-details-card'

interface PatientDetailsTabProps {
  patient: GetPatientResponse['patient']
}

export function PatientDetailsTab({ patient }: PatientDetailsTabProps) {
  const { clinicalDetails, patientDetails, responsibleDetails, schoolDetails } =
    getDetailsFromPatient(patient)

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <PatientDetailsCard icon={UserIcon} title="Informações do paciente">
          <div className="space-y-3">
            {patientDetails.map((detail) => (
              <div key={detail.title}>
                <h4 className="text-sm text-muted-foreground">
                  {detail.title}
                </h4>
                <p className="text-base font-medium">{detail.description}</p>
              </div>
            ))}
          </div>
        </PatientDetailsCard>

        <PatientDetailsCard icon={UserIcon} title="Informações do responsável">
          <div className="space-y-3">
            {responsibleDetails.map((detail) => (
              <div key={detail.title}>
                <h4 className="text-sm text-muted-foreground">
                  {detail.title}
                </h4>
                <p className="text-base font-medium">{detail.description}</p>
              </div>
            ))}
          </div>
        </PatientDetailsCard>

        <PatientDetailsCard icon={GraduationCapIcon} title="Contexto escolar">
          <div className="space-y-3">
            {schoolDetails.map((detail) => (
              <div key={detail.title}>
                <h4 className="text-sm text-muted-foreground">
                  {detail.title}
                </h4>
                <p className="text-base font-medium">{detail.description}</p>
              </div>
            ))}
          </div>
        </PatientDetailsCard>
      </div>

      <PatientDetailsCard icon={HospitalIcon} title="Contexto clínico">
        <div className="space-y-3">
          {clinicalDetails.map((detail) => (
            <div key={detail.title}>
              <h4 className="text-sm text-muted-foreground">{detail.title}</h4>
              <p className="text-base font-medium">{detail.description}</p>
            </div>
          ))}
        </div>
      </PatientDetailsCard>
    </>
  )
}
