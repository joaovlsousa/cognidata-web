import { useGetTotalOfPatientsWithAlert } from '@/hooks/http/patients/use-get-total-of-patients-with-alert'
import { MetadataCard } from './metadata-card'
import type { MetadataCardSkeletonProps } from './metadata-card-skeleton'

export function TotalOfPatientsWithAlertMetadataCard(
  props: MetadataCardSkeletonProps
) {
  const { data } = useGetTotalOfPatientsWithAlert()

  return (
    <MetadataCard
      {...props}
      value={data.totalOfPatients}
      description={
        data.thisMonth > 0 ? `+${data.thisMonth} este mês` : undefined
      }
    />
  )
}
