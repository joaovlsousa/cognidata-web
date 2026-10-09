import { useSuspenseQuery } from '@tanstack/react-query'
import { getAverage } from '@/http/sessions/get-average'

export function useGetAverage() {
  return useSuspenseQuery({
    queryKey: ['sessions', 'average'],
    queryFn: () => getAverage(),
  })
}
