import { useSuspenseQuery } from '@tanstack/react-query'
import { useGetSessionsFilters } from '@/hooks/use-get-sessions-filters'
import { getSessions } from '@/http/sessions/get-sessions'

export function useGetSessions() {
  const { filters } = useGetSessionsFilters()

  return useSuspenseQuery({
    queryKey: ['sessions', filters],
    queryFn: () =>
      getSessions({
        ...filters,
        name: filters.name ?? undefined,
      }),
  })
}
