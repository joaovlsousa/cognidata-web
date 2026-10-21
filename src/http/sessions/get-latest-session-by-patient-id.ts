import { api } from '@/lib/axios'

export interface GetLatestSessionByPatientIdRequest {
  patientId: string
}

export type LatestSessionSkill =
  | 'alliteration'
  | 'segmentation'
  | 'visualMemory'
  | 'rhyme'
  | 'visualMotorCoordination'

export interface LatestSessionBySkill {
  id: string
  applicatorId: string
  patientId: string
  durationInSeconds: number
  countQuestion: number
  skill: LatestSessionSkill
  score: number
  percentage: number
  thetaFinal: number
  thetaError: number
  startTime: string
  endTime: string
  createdAt: string | null
}

export interface GetLatestSessionByPatientIdResponse {
  alliteration: LatestSessionBySkill | null
  segmentation: LatestSessionBySkill | null
  visualMemory: LatestSessionBySkill | null
  rhyme: LatestSessionBySkill | null
}

export async function getLatestSessionByPatientId({
  patientId,
}: GetLatestSessionByPatientIdRequest): Promise<GetLatestSessionByPatientIdResponse> {
  const response = await api.get<GetLatestSessionByPatientIdResponse>(
    `/patients/${patientId}/sessions/latest`
  )

  return response.data
}
