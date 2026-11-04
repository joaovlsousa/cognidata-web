import { useSuspenseQuery } from '@tanstack/react-query'
import {
  type GetSessionsByPatientIdRequest,
  getSessionsByPatientId,
} from '@/http/sessions/get-sessions-by-patient-id'

export function useGetSessionsByPatientId(
  params: GetSessionsByPatientIdRequest
) {
  return useSuspenseQuery({
    queryKey: ['patients', params.patientId, 'sessions'],
    queryFn: () => getSessionsByPatientId(params),
  })
}
