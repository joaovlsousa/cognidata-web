import { CartesianGrid, Dot, Line, LineChart, XAxis, YAxis } from 'recharts'
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

interface PatientEvolutionChartProps {
  data: {
    session: string
    theta: number
  }[]
}

const chartConfig = {
  theta: {
    label: 'Habilidade estimada',
    color: 'var(--primary)',
  },
} satisfies ChartConfig

export function PatientEvolutionChart({ data }: PatientEvolutionChartProps) {
  return (
    <ChartContainer config={chartConfig}>
      <LineChart
        accessibilityLayer
        data={data}
        margin={{
          top: 8,
          right: 24,
          left: -32,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} />

        <XAxis dataKey="session" />
        <YAxis domain={[-3, 3]} tickCount={7} />

        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" className="min-w-52" />}
        />
        <Line
          dataKey="theta"
          type="natural"
          stroke="var(--color-theta)"
          strokeWidth={2}
          dot={({ payload, ...props }) => (
            <Dot
              key={payload.session}
              r={4}
              cx={props.cx}
              cy={props.cy}
              fill="var(--primary)"
              stroke="var(--primary)"
            />
          )}
        />
      </LineChart>
    </ChartContainer>
  )
}
