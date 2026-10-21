import { SkillsBarChart } from '@/components/charts/skills-bar-chart'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { TabsContent } from '@/components/ui/tabs'
import { useGetLatestSessionByPatientId } from '@/hooks/http/sessions/use-get-latest-session-by-patient-id'
import { formatDuration } from '@/lib/utils'

interface PatientPerformanceTabProps {
  patientId: string
}

const skills = [
  { key: 'alliteration', label: 'Aliteração' },
  { key: 'segmentation', label: 'Segmentação' },
  { key: 'visualMemory', label: 'Memória visual' },
  { key: 'rhyme', label: 'Rima' },
] as const

export function PatientPerformanceTab({
  patientId,
}: PatientPerformanceTabProps) {
  const { data } = useGetLatestSessionByPatientId({ patientId })

  return (
    <TabsContent value="patient-performance" className="pt-2">
      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted">
              <TableHead className="pl-4">Tarefa</TableHead>
              <TableHead className="text-center">Habilidade</TableHead>
              <TableHead className="text-center">Percentual</TableHead>
              <TableHead className="text-center">Pontuação</TableHead>
              <TableHead className="pr-4 text-right">Duração</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {skills.map(({ key, label }) => {
              const session = data[key]

              return (
                <TableRow key={key}>
                  <TableCell className="pl-4 font-medium">{label}</TableCell>
                  {session ? (
                    <>
                      <TableCell className="text-center">
                        {session.thetaFinal.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-center">
                        {session.percentage.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-center">
                        {session.score}/{session.countQuestion}
                      </TableCell>
                      <TableCell className="pr-4 text-right">
                        {formatDuration(session.durationInSeconds)}
                      </TableCell>
                    </>
                  ) : (
                    <TableCell
                      colSpan={4}
                      className="pr-4 text-right text-muted-foreground"
                    >
                      Nenhuma sessão registrada para essa habilidade
                    </TableCell>
                  )}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      <Card className="mt-8 shadow-md">
        <CardHeader>
          <CardTitle>Habilidades estimadas</CardTitle>
          <CardDescription>
            Última habilidade estimada do paciente para cada tarefa.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SkillsBarChart
            values={{
              alliteration: data.alliteration?.thetaFinal ?? null,
              segmentation: data.segmentation?.thetaFinal ?? null,
              visualMemory: data.visualMemory?.thetaFinal ?? null,
              rhyme: data.rhyme?.thetaFinal ?? null,
            }}
          />
        </CardContent>
      </Card>
    </TabsContent>
  )
}
