import { api } from '@/lib/axios'

export type SessionSkill =
  | 'alliteration'
  | 'segmentation'
  | 'visualMemory'
  | 'rhyme'

export interface GetSessionsByPatientIdRequest {
  patientId: string
}

export interface GetSessionsByPatientIdResponse {
  sessions: {
    id: string
    applicatorId: string
    patientId: string
    durationInSeconds: number
    countQuestion: number
    skill: SessionSkill
    score: number
    percentage: number
    thetaFinal: number
    thetaError: number
    startTime: string
    endTime: string
    createdAt: string | null
  }[]
}

export async function getSessionsByPatientId({
  patientId,
}: GetSessionsByPatientIdRequest): Promise<GetSessionsByPatientIdResponse> {
  const response = await api.get<GetSessionsByPatientIdResponse>(
    `/patients/${patientId}/sessions`
  )

  return response.data
}
