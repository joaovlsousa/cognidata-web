'use client'

import {
  Label,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from 'recharts'

import { type ChartConfig, ChartContainer } from '@/components/ui/chart'

export const description = 'A radial chart with text'

interface ScoreRadialChartProps {
  score: number
  countQuestion: number
  percentage: number
}

const chartConfig = {
  score: {
    label: 'Score',
    color: 'var(--primary)',
  },
} satisfies ChartConfig

export function ScoreRadialChart({
  countQuestion,
  percentage,
  score,
}: ScoreRadialChartProps) {
  const normalizedPercentage = Math.min(Math.max(percentage, 0), 100)
  const chartData = [
    { title: 'percentage', percentage: normalizedPercentage, score },
  ]

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square size-24"
    >
      <RadialBarChart
        data={chartData}
        startAngle={90}
        endAngle={-270}
        outerRadius="86%"
        innerRadius="70%"
      >
        <PolarAngleAxis
          type="number"
          domain={[0, 100]}
          tick={false}
          axisLine={false}
        />
        <RadialBar
          dataKey="percentage"
          background={{ fill: 'var(--border)' }}
          cornerRadius={10}
          fill="var(--primary)"
          isAnimationActive={false}
        />

        <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
          <Label
            content={({ viewBox }) => {
              if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) - 3}
                      className="fill-foreground text-base font-bold"
                    >
                      {chartData[0].percentage.toLocaleString()}%
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 10}
                      className="fill-muted-foreground text-[8px]"
                    >
                      {chartData[0].score.toLocaleString()}/{countQuestion}
                    </tspan>
                  </text>
                )
              }
            }}
          />
        </PolarRadiusAxis>
      </RadialBarChart>
    </ChartContainer>
  )
}
