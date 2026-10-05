import { api } from '@/lib/axios'

export interface GetTotalOfSessionsResponse {
  totalOfSessions: number
  thisMonth: number
}

export async function getTotalOfSessions(): Promise<GetTotalOfSessionsResponse> {
  const response = await api.get<GetTotalOfSessionsResponse>('/sessions/total')

  return response.data
}
