import { ThetaLineChart } from '@/components/charts/theta-line-chart'

const data = [
  { item: 'Item 1', theta: -1.2, difficulty: -0.3 },
  { item: 'Item 2', theta: 1.8, difficulty: 0.4 },
  { item: 'Item 3', theta: 0.2, difficulty: 0.1 },
  { item: 'Item 4', theta: -0.8, difficulty: 0.3 },
  { item: 'Item 5', theta: 1.5, difficulty: 0.9 },
]

export function ExampleChart() {
  return <ThetaLineChart data={data} />
}
