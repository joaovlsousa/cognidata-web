import { api } from '@/lib/axios'

export interface GetTotalOfPatientsWithAlertResponse {
  totalOfPatients: number
  thisMonth: number
}

export async function getTotalOfPatientsWithAlert(): Promise<GetTotalOfPatientsWithAlertResponse> {
  const response = await api.get<GetTotalOfPatientsWithAlertResponse>(
    '/patients/with-alert/total'
  )

  return response.data
}
