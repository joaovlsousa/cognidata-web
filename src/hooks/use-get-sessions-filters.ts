import { parseAsInteger, parseAsString, useQueryStates } from 'nuqs'
import { useTransition } from 'react'

export const sessionsSearchParams = {
  page: parseAsInteger.withDefault(1),
  perPage: parseAsInteger.withDefault(10),
  name: parseAsString,
}

export function useGetSessionsFilters() {
  const [isPending, startTransition] = useTransition()
  const [filters, setFilters] = useQueryStates(sessionsSearchParams, {
    startTransition,
  })

  function handleSetName(name: string | null) {
    setFilters({
      name,
      page: 1,
      perPage: 10,
    })
  }

  return { filters, setFilters, handleSetName, isPending }
}
