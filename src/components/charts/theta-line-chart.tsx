import { CartesianGrid, Dot, Line, LineChart, XAxis, YAxis } from 'recharts'
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '../ui/chart'

interface ThetaLineChartProps {
  data: {
    item: string
    theta: number
    difficulty: number
  }[]
}

const chartConfig = {
  theta: {
    label: 'Habilidade estimada',
    color: 'var(--primary)',
  },
  difficulty: {
    label: 'Dificuldade do item',
    color: 'var(--destructive)',
  },
} satisfies ChartConfig

export function ThetaLineChart({ data }: ThetaLineChartProps) {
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

        <XAxis dataKey="item" />
        <YAxis domain={[-3, 3]} tickCount={7} />

        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" className="min-w-52" />}
        />
        <Line
          dataKey="theta"
          type="natural"
          stroke="var(--color-primary)"
          strokeWidth={2}
          dot={({ payload, ...props }) => {
            return (
              <Dot
                key={payload.theta}
                r={4}
                cx={props.cx}
                cy={props.cy}
                fill="var(--primary)"
                stroke="var(--primary)"
              />
            )
          }}
        />
        <Line
          dataKey="difficulty"
          type="natural"
          stroke="var(--color-destructive)"
          strokeWidth={2}
          dot={({ payload, ...props }) => {
            return (
              <Dot
                key={payload.difficulty}
                r={4}
                cx={props.cx}
                cy={props.cy}
                fill="var(--destructive)"
                stroke="var(--destructive)"
              />
            )
          }}
        />
      </LineChart>
    </ChartContainer>
  )
}
