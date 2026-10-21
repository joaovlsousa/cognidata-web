import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetItemsAverageRequest,
  getItemsAverage,
} from '@/http/sessions/get-items-average'

export function useGetItemsAverage(params: GetItemsAverageRequest) {
  return useSuspenseQuery({
    queryKey: ['sessions', 'items', 'average', params.skill],
    queryFn: () => getItemsAverage(params),
  })
}
