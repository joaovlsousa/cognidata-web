import { api } from '@/lib/axios'

export interface GetSessionsRequest {
  page: number
  perPage: number
  name?: string
}

export interface GetSessionsResponse {
  sessions: {
    id: string
    createdAt: Date | null
    applicatorId: string
    patientId: string
    durationInSeconds: number
    countQuestion: number
    skill: 'alliteration' | 'segmentation' | 'visualMemory' | 'rhyme'
    score: number
    percentage: number
    startTime: Date
    endTime: Date
    patientName: string
  }[]
  meta: {
    page: number
    perPage: number
    total: number
    totalPages: number
  }
}

export async function getSessions({
  page,
  perPage,
  name,
}: GetSessionsRequest): Promise<GetSessionsResponse> {
  const response = await api.get<GetSessionsResponse>('/sessions', {
    params: {
      page,
      perPage,
      name: name ?? undefined,
    },
  })

  return response.data
}
