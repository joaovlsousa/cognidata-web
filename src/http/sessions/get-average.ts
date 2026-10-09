import { api } from '@/lib/axios'

export interface GetAverageResponse {
  average: {
    alliteration: number | null
    segmentation: number | null
    visualMemory: number | null
    rhyme: number | null
  }
}

export async function getAverage(): Promise<GetAverageResponse> {
  const response = await api.get<GetAverageResponse>('/sessions/average')

  return response.data
}
