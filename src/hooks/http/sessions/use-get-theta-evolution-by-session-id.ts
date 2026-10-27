import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetThetaEvolutionBySessionIdRequest,
  getThetaEvolutionBySessionId,
} from '@/http/sessions/get-theta-evolution-by-session-id'

export function useGetThetaEvolutionBySessionId(
  params: GetThetaEvolutionBySessionIdRequest
) {
  return useSuspenseQuery({
    queryKey: [
      'sessions',
      params.sessionId,
      'items',
      'theta-evolution',
      params.skill,
    ],
    queryFn: () => getThetaEvolutionBySessionId(params),
  })
}
