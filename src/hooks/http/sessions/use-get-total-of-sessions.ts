import { useSuspenseQuery } from '@tanstack/react-query'
import { getTotalOfSessions } from '@/http/sessions/get-total-of-sessions'

export function useGetTotalOfSessions() {
  return useSuspenseQuery({
    queryKey: ['sessions', 'total'],
    queryFn: () => getTotalOfSessions(),
  })
}
