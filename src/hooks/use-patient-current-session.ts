import { parseAsString, useQueryStates } from 'nuqs'
import { useTransition } from 'react'

export const patientCurrentSessionSearchParams = {
  sessionId: parseAsString,
}

export function usePatientCurrentSession() {
  const [isPending, startTransition] = useTransition()
  const [filters, setFilters] = useQueryStates(
    patientCurrentSessionSearchParams,
    {
      startTransition,
    }
  )

  function setSessionId(sessionId: string) {
    setFilters({ sessionId })
  }

  function clearSessionId() {
    setFilters({ sessionId: null })
  }

  return {
    sessionId: filters.sessionId,
    setSessionId,
    clearSessionId,
    isPending,
  }
}
