import { zodResolver } from '@hookform/resolvers/zod'
import { Suspense } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ItemsAverageChart } from './items-average-chart'
import { ItemsAverageChartSkeleton } from './items-average-chart-skeleton'

const itemsAverageSchema = z.object({
  skill: z.enum(['alliteration', 'segmentation', 'visualMemory', 'rhyme']),
})

type ItemsAverageFormValues = z.infer<typeof itemsAverageSchema>

const skillOptions: {
  value: ItemsAverageFormValues['skill']
  label: string
}[] = [
  { value: 'alliteration', label: 'Aliteração' },
  { value: 'segmentation', label: 'Segmentação' },
  { value: 'visualMemory', label: 'Memória visual' },
  { value: 'rhyme', label: 'Rima' },
]

export function ItemsAverageCard() {
  const form = useForm<ItemsAverageFormValues>({
    resolver: zodResolver(itemsAverageSchema),
    mode: 'onChange',
    defaultValues: {
      skill: 'alliteration',
    },
  })
  const skill = useWatch({
    control: form.control,
    name: 'skill',
  })

  const selectedSkillLabel = skillOptions.find(
    (option) => option.value === skill
  )?.label

  return (
    <Card className="shadow-md">
      <CardHeader>
        <CardTitle>Evolução da habilidade estimada</CardTitle>
        <CardDescription>
          Média da evolução, para cada tarefa, da dificuldade do item de acordo
          com a habilidade estimada dos pacientes.
        </CardDescription>

        <div className="mt-3 flex items-end justify-between gap-6">
          <Controller
            name="skill"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                className="w-fit gap-1.5"
                aria-invalid={fieldState.invalid}
              >
                <FieldLabel htmlFor="items-average-skill">
                  Habilidade selecionada
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="items-average-skill"
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue>{selectedSkillLabel}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {skillOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <div className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <Badge variant="outline">
              <span className="size-2 rounded-full bg-primary" />
              Habilidade estimada
            </Badge>

            <Badge variant="outline">
              <span className="size-2 rounded-full bg-destructive" />
              Dificuldade do item
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Suspense fallback={<ItemsAverageChartSkeleton />}>
          <ItemsAverageChart skill={skill} />
        </Suspense>
      </CardContent>
    </Card>
  )
}
