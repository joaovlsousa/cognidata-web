import { useSuspenseQuery } from '@tanstack/react-query'
import { getTotalOfPatientsWithAlert } from '@/http/patients/get-total-of-patients-with-alert'

export function useGetTotalOfPatientsWithAlert() {
  return useSuspenseQuery({
    queryKey: ['patients', 'alert', 'total'],
    queryFn: () => getTotalOfPatientsWithAlert(),
  })
}
