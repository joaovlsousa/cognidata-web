import { api } from '@/lib/axios'

export type ThetaEvolutionSkill =
  | 'alliteration'
  | 'segmentation'
  | 'visualMemory'
  | 'rhyme'

export interface GetThetaEvolutionBySessionIdRequest {
  sessionId: string
  skill: ThetaEvolutionSkill
}

export interface GetThetaEvolutionBySessionIdResponse {
  items: {
    itemIndex: number
    theta: number
    difficulty: number
  }[]
}

export async function getThetaEvolutionBySessionId({
  sessionId,
  skill,
}: GetThetaEvolutionBySessionIdRequest): Promise<GetThetaEvolutionBySessionIdResponse> {
  const response = await api.get<GetThetaEvolutionBySessionIdResponse>(
    `/sessions/${sessionId}/items/theta-evolution`,
    {
      params: {
        skill,
      },
    }
  )

  return response.data
}
