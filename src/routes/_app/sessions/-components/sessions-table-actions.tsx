import { Link } from '@tanstack/react-router'
import { InfoIcon, MoreHorizontalIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { TableCell } from '@/components/ui/table'

interface SessionsTableActionsProps {
  patientId: string
  sessionId: string
}

export function SessionsTableActions({
  patientId,
  sessionId,
}: SessionsTableActionsProps) {
  return (
    <TableCell className="pr-3 text-right">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon" className="size-8">
              <MoreHorizontalIcon />
              <span className="sr-only">Abrir menu</span>
            </Button>
          }
        />
        <DropdownMenuContent align="end" className="min-w-fit">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Ações</DropdownMenuLabel>

            <Link
              to="/patients/$patientId"
              params={{ patientId }}
              search={{ tab: 'performace', sessionId }}
            >
              <DropdownMenuItem>
                <InfoIcon className="text-primary hover:text-primary" />
                <span>Detalhes do paciente</span>
              </DropdownMenuItem>
            </Link>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </TableCell>
  )
}
