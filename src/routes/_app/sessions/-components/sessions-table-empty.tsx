import { GhostIcon } from 'lucide-react'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { TableCell, TableRow } from '@/components/ui/table'

export function SessionsTableEmpty() {
  return (
    <TableRow>
      <TableCell colSpan={8}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <GhostIcon />
            </EmptyMedia>
            <EmptyTitle>Nenhuma aplicação encontrada</EmptyTitle>
            <EmptyDescription>
              Ainda não há aplicações registradas na plataforma.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </TableCell>
    </TableRow>
  )
}
