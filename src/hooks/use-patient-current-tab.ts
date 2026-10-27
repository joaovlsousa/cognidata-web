import { parseAsStringEnum, useQueryStates } from 'nuqs'
import { useTransition } from 'react'

export const patientCurrentTabSearchParams = {
  tab: parseAsStringEnum(['info', 'performace', 'evolution']).withDefault(
    'info'
  ),
}

export function usePatientCurrentTab() {
  const [isPending, startTransition] = useTransition()
  const [filters, setFilters] = useQueryStates(patientCurrentTabSearchParams, {
    startTransition,
  })

  return { filters, setFilters, isPending }
}
