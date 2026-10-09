import { cn } from '@/lib/utils'
import { Progress, ProgressLabel, ProgressValue } from '../ui/progress'

export interface SkillsBarChartValues {
  alliteration: number | null
  segmentation: number | null
  visualMemory: number | null
  rhyme: number | null
}

interface SkillsBarChartProps {
  values: SkillsBarChartValues
}

export function SkillsBarChart({ values }: SkillsBarChartProps) {
  function getSkillColorClass(value: number | null): string {
    if (value === null) {
      return '**:data-[slot="progress-indicator"]:hidden'
    }

    if (value < -1) {
      return '**:data-[slot="progress-indicator"]:bg-destructive'
    }

    if (value < 0) {
      return '**:data-[slot="progress-indicator"]:bg-amber-500'
    }

    return '**:data-[slot="progress-indicator"]:bg-primary'
  }

  return (
    <div className="space-y-3">
      <Progress
        value={values.alliteration}
        min={-3}
        max={3}
        className={cn('w-full gap-2', getSkillColorClass(values.alliteration))}
      >
        <ProgressLabel>Aliteração</ProgressLabel>
        <ProgressValue>
          {(_, value) => (value ? value.toFixed(2) : 'N/A')}
        </ProgressValue>
      </Progress>

      <Progress
        value={values.segmentation}
        min={-3}
        max={3}
        className={cn('w-full gap-2', getSkillColorClass(values.segmentation))}
      >
        <ProgressLabel>Segmentação</ProgressLabel>
        <ProgressValue>
          {(_, value) => (value ? value.toFixed(2) : 'N/A')}
        </ProgressValue>
      </Progress>

      <Progress
        value={values.visualMemory}
        min={-3}
        max={3}
        className={cn('w-full gap-2', getSkillColorClass(values.visualMemory))}
      >
        <ProgressLabel>Memória visual</ProgressLabel>
        <ProgressValue>
          {(_, value) => (value ? value.toFixed(2) : 'N/A')}
        </ProgressValue>
      </Progress>

      <Progress
        value={values.rhyme}
        min={-3}
        max={3}
        className={cn('w-full gap-2', getSkillColorClass(values.rhyme))}
      >
        <ProgressLabel>Rima</ProgressLabel>
        <ProgressValue>
          {(_, value) => (value ? value.toFixed(2) : 'N/A')}
        </ProgressValue>
      </Progress>
    </div>
  )
}
