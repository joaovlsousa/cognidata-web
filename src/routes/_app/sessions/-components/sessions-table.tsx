import { Link } from '@tanstack/react-router'
import { format } from 'date-fns'
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table'
import { useGetSessions } from '@/hooks/http/sessions/use-get-sessions'
import { formatDuration } from '@/lib/utils'
import { SessionsTableActions } from './sessions-table-actions'
import { SessionsTableEmpty } from './sessions-table-empty'
import { SessionsTableHeader } from './sessions-table-header'

const skillLabels = {
  alliteration: 'Aliteração',
  segmentation: 'Segmentação',
  visualMemory: 'Memória visual',
  rhyme: 'Rima',
} as const

export function SessionsTable() {
  const {
    data: { sessions },
  } = useGetSessions()

  return (
    <Table className="min-w-280 lg:min-w-0">
      <SessionsTableHeader />

      <TableBody>
        {sessions.length === 0 && <SessionsTableEmpty />}

        {sessions.map((session) => (
          <TableRow key={session.id}>
            <TableCell className="text-base font-medium">
              <Link
                to="/patients/$patientId"
                params={{ patientId: session.patientId }}
                search={{ tab: 'performace', sessionId: session.id }}
                className="hover:underline"
              >
                {session.patientName}
              </Link>
            </TableCell>

            <TableCell>{skillLabels[session.skill]}</TableCell>

            <TableCell className="text-center">
              {session.countQuestion}
            </TableCell>

            <TableCell className="text-center">{session.score}</TableCell>

            <TableCell className="text-center">
              {session.percentage.toFixed(0)}%
            </TableCell>

            <TableCell>
              {format(new Date(session.startTime), `dd/MM/yyyy '-' HH:mm`)}
            </TableCell>

            <TableCell className="text-center">
              {formatDuration(session.durationInSeconds)}
            </TableCell>

            <SessionsTableActions
              patientId={session.patientId}
              sessionId={session.id}
            />
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
