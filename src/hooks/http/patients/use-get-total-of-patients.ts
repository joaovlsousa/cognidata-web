import { useSuspenseQuery } from '@tanstack/react-query'
import { getTotalOfPatients } from '@/http/patients/get-total-of-patients'

export function useGetTotalOfPatients() {
  return useSuspenseQuery({
    queryKey: ['patients', 'total'],
    queryFn: () => getTotalOfPatients(),
  })
}
