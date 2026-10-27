import { api } from '@/lib/axios'

export type PatientEvolutionSkill =
  | 'alliteration'
  | 'segmentation'
  | 'visualMemory'
  | 'rhyme'

export interface GetPatientEvolutionBySkillRequest {
  patientId: string
  skill: PatientEvolutionSkill
}

export interface GetPatientEvolutionBySkillResponse {
  sessions: {
    id: string
    createdAt: string
    thetaFinal: number
  }[]
}

export async function getPatientEvolutionBySkill({
  patientId,
  skill,
}: GetPatientEvolutionBySkillRequest): Promise<GetPatientEvolutionBySkillResponse> {
  const response = await api.get<GetPatientEvolutionBySkillResponse>(
    `/patients/${patientId}/sessions/evolution`,
    {
      params: {
        skill,
      },
    }
  )

  return response.data
}
