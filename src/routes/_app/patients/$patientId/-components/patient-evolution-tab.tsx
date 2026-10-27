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
import { useGetPatientEvolutionBySkill } from '@/hooks/http/sessions/use-get-patient-evolution-by-skill'
import type { PatientEvolutionSkill } from '@/http/sessions/get-patient-evolution-by-skill'
import { PatientEvolutionChart } from './patient-evolution-chart'

interface PatientEvolutionTabProps {
  patientId: string
}

const patientEvolutionSchema = z.object({
  skill: z.enum(['alliteration', 'segmentation', 'visualMemory', 'rhyme']),
})

type PatientEvolutionFormValues = z.infer<typeof patientEvolutionSchema>

const skillOptions: {
  value: PatientEvolutionSkill
  label: string
}[] = [
  { value: 'alliteration', label: 'Aliteração' },
  { value: 'segmentation', label: 'Segmentação' },
  { value: 'visualMemory', label: 'Memória visual' },
  { value: 'rhyme', label: 'Rima' },
]

function PatientEvolutionChartContent({
  patientId,
  skill,
}: PatientEvolutionTabProps & { skill: PatientEvolutionSkill }) {
  const { data } = useGetPatientEvolutionBySkill({ patientId, skill })

  const chartData = data.sessions.map((session, index) => ({
    session: `Sessão ${index + 1}`,
    theta: session.thetaFinal,
  }))

  return <PatientEvolutionChart data={chartData} />
}

export function PatientEvolutionTab({ patientId }: PatientEvolutionTabProps) {
  const form = useForm<PatientEvolutionFormValues>({
    resolver: zodResolver(patientEvolutionSchema),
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
        <CardTitle>Evolução da habilidade do paciente</CardTitle>
        <CardDescription>
          Evolução da habilidade estimada do paciente ao longo das sessões.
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
                <FieldLabel htmlFor="patient-evolution-skill">
                  Habilidade selecionada
                </FieldLabel>
                <Select
                  name={field.name}
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    id="patient-evolution-skill"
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

          <Badge variant="outline">
            <span className="size-2 rounded-full bg-primary" />
            Habilidade estimada
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <Suspense
          fallback={
            <div className="aspect-video w-full animate-pulse rounded-md bg-muted" />
          }
        >
          <PatientEvolutionChartContent patientId={patientId} skill={skill} />
        </Suspense>
      </CardContent>
    </Card>
  )
}
