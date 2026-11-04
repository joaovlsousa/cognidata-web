import { api } from '@/lib/axios'
import type { SessionSkill } from './get-sessions-by-patient-id'

export interface GetSessionByIdRequest {
  sessionId: string
}

export interface GetSessionByIdResponse {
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
}

export async function getSessionById({
  sessionId,
}: GetSessionByIdRequest): Promise<GetSessionByIdResponse> {
  const response = await api.get<GetSessionByIdResponse>(
    `/sessions/${sessionId}`
  )

  return response.data
}
