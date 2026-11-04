import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetSessionByIdRequest,
  getSessionById,
} from '@/http/sessions/get-session-by-id'

export function useGetSessionById(params: GetSessionByIdRequest) {
  return useSuspenseQuery({
    queryKey: ['sessions', params.sessionId],
    queryFn: () => getSessionById(params),
  })
}
