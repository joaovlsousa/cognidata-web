import { format } from 'date-fns'
import { ArrowLeftIcon } from 'lucide-react'
import { SkillsBarChart } from '@/components/charts/skills-bar-chart'
import { ThetaLineChart } from '@/components/charts/theta-line-chart'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useGetSessionById } from '@/hooks/http/sessions/use-get-session-by-id'
import { useGetSessionsByPatientId } from '@/hooks/http/sessions/use-get-sessions-by-patient-id'
import { useGetThetaEvolutionBySessionId } from '@/hooks/http/sessions/use-get-theta-evolution-by-session-id'
import { usePatientCurrentSession } from '@/hooks/use-patient-current-session'
import { formatDuration } from '@/lib/utils'

interface PatientPerformanceTabProps {
  patientId: string
}

const skillLabels = {
  alliteration: 'Aliteração',
  segmentation: 'Segmentação',
  visualMemory: 'Memória visual',
  rhyme: 'Rima',
} as const

export function PatientPerformanceTab({
  patientId,
}: PatientPerformanceTabProps) {
  const { sessionId, clearSessionId } = usePatientCurrentSession()

  if (sessionId) {
    return (
      <PatientSessionDetails sessionId={sessionId} onBack={clearSessionId} />
    )
  }

  return <PatientSessionsList patientId={patientId} />
}

function PatientSessionsList({ patientId }: PatientPerformanceTabProps) {
  const { data } = useGetSessionsByPatientId({ patientId })
  const { setSessionId } = usePatientCurrentSession()

  if (data.sessions.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>Nenhuma sessão registrada</EmptyTitle>
          <EmptyDescription>
            Este paciente ainda não possui sessões de desempenho.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted">
            <TableHead className="pl-4">Habilidade</TableHead>
            <TableHead>Data e hora</TableHead>
            <TableHead className="text-center">Pontuação</TableHead>
            <TableHead className="text-center">Percentual</TableHead>
            <TableHead className="pr-4 text-right">Duração</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.sessions.map((session) => (
            <TableRow
              key={session.id}
              className="cursor-pointer"
              onClick={() => setSessionId(session.id)}
            >
              <TableCell className="pl-4 font-medium">
                {skillLabels[session.skill]}
              </TableCell>
              <TableCell>
                {format(new Date(session.startTime), `dd/MM/yyyy '-' HH:mm`)}
              </TableCell>
              <TableCell className="text-center">
                {session.score}/{session.countQuestion}
              </TableCell>
              <TableCell className="text-center">
                {session.percentage.toFixed(2)}%
              </TableCell>
              <TableCell className="pr-4 text-right">
                {formatDuration(session.durationInSeconds)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function PatientSessionDetails({
  sessionId,
  onBack,
}: {
  sessionId: string
  onBack: () => void
}) {
  const { data: session } = useGetSessionById({ sessionId })

  return (
    <>
      <Button variant="ghost" className="mb-4" onClick={onBack}>
        <ArrowLeftIcon />
        Voltar para sessões
      </Button>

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
            <TableRow>
              <TableCell className="pl-4 font-medium">
                {skillLabels[session.skill]}
              </TableCell>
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
            </TableRow>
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
              alliteration:
                session.skill === 'alliteration' ? session.thetaFinal : null,
              segmentation:
                session.skill === 'segmentation' ? session.thetaFinal : null,
              visualMemory:
                session.skill === 'visualMemory' ? session.thetaFinal : null,
              rhyme: session.skill === 'rhyme' ? session.thetaFinal : null,
            }}
          />
        </CardContent>
      </Card>

      <PatientSessionThetaChart
        sessionId={session.id}
        skill={session.skill}
      />
    </>
  )
}

function PatientSessionThetaChart({
  sessionId,
  skill,
}: {
  sessionId: string
  skill: 'alliteration' | 'segmentation' | 'visualMemory' | 'rhyme'
}) {
  const { data } = useGetThetaEvolutionBySessionId({ sessionId, skill })

  const chartData = data.items.map((item) => ({
    item: `Item ${item.itemIndex}`,
    theta: item.theta,
    difficulty: item.difficulty,
  }))

  return (
    <Card className="mt-8 shadow-md">
      <CardHeader>
        <CardTitle>Visualização de theta</CardTitle>
        <CardDescription>
          Evolução da habilidade estimada e dificuldade de cada item da sessão.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ThetaLineChart data={chartData} />
      </CardContent>
    </Card>
  )
}
