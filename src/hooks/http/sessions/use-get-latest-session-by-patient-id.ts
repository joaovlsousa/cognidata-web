import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetLatestSessionByPatientIdRequest,
  getLatestSessionByPatientId,
} from '@/http/sessions/get-latest-session-by-patient-id'

export function useGetLatestSessionByPatientId(
  params: GetLatestSessionByPatientIdRequest
) {
  return useSuspenseQuery({
    queryKey: ['patients', params.patientId, 'sessions', 'latest'],
    queryFn: () => getLatestSessionByPatientId(params),
  })
}
