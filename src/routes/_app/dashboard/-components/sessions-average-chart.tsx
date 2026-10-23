import { SkillsBarChart } from '@/components/charts/skills-bar-chart'
import { useGetAverage } from '@/hooks/http/sessions/use-get-average'

export function SessionsAverageChart() {
  const { data } = useGetAverage()

  return <SkillsBarChart values={data.average} />
}
