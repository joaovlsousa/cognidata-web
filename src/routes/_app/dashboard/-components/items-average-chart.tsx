import { ThetaLineChart } from '@/components/charts/theta-line-chart'
import { useGetItemsAverage } from '@/hooks/http/sessions/use-get-items-average'
import type { GetItemsAverageRequest } from '@/http/sessions/get-items-average'

type ItemsAverageChartProps = GetItemsAverageRequest

export function ItemsAverageChart({ skill }: ItemsAverageChartProps) {
  const { data } = useGetItemsAverage({ skill })

  const chartData = data.items.map((item) => ({
    item: `Item ${item.itemIndex}`,
    theta: item.averageTheta,
    difficulty: item.difficulty,
  }))

  return <ThetaLineChart data={chartData} />
}
