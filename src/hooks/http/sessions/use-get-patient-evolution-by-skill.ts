import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetPatientEvolutionBySkillRequest,
  getPatientEvolutionBySkill,
} from '@/http/sessions/get-patient-evolution-by-skill'

export function useGetPatientEvolutionBySkill(
  params: GetPatientEvolutionBySkillRequest
) {
  return useSuspenseQuery({
    queryKey: [
      'patients',
      params.patientId,
      'sessions',
      'evolution',
      params.skill,
    ],
    queryFn: () => getPatientEvolutionBySkill(params),
  })
}
