import { useGetTotalOfSessions } from '@/hooks/http/sessions/use-get-total-of-sessions'
import { MetadataCard } from './metadata-card'
import type { MetadataCardSkeletonProps } from './metadata-card-skeleton'

export function TotalOfSessionsMetadataCard(props: MetadataCardSkeletonProps) {
  const { data } = useGetTotalOfSessions()

  return (
    <MetadataCard
      {...props}
      value={data.totalOfSessions}
      description={
        data.thisMonth > 0 ? `+${data.thisMonth} este mês` : undefined
      }
    />
  )
}
