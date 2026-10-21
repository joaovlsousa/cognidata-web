import { api } from '@/lib/axios'

export type ItemsAverageType =
  | 'alliteration'
  | 'segmentation'
  | 'visualMemory'
  | 'rhyme'

export interface GetItemsAverageRequest {
  skill: ItemsAverageType
}

export interface GetItemsAverageResponse {
  items: {
    itemIndex: number
    averageTheta: number
    difficulty: number
  }[]
}

export async function getItemsAverage({
  skill,
}: GetItemsAverageRequest): Promise<GetItemsAverageResponse> {
  const response = await api.get<GetItemsAverageResponse>(
    '/sessions/items/average',
    {
      params: {
        skill,
      },
    }
  )

  return response.data
}
