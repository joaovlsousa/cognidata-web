import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table'
import { SessionsTableHeader } from './sessions-table-header'

export function SessionsTableSkeleton() {
  return (
    <Table className="min-w-[1120px] lg:min-w-0">
      <SessionsTableHeader />

      <TableBody>
        {Array.from({ length: 10 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: <Skeleton only>
          <TableRow key={`session-skeleton-${i}`}>
            {Array.from({ length: 8 }).map((__, cellIndex) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: <Skeleton only>
              <TableCell key={`session-skeleton-${i}-${cellIndex}`}>
                <Skeleton className="h-6 w-24" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
