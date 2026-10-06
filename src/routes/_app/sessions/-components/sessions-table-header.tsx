import { TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function SessionsTableHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="pl-3">Paciente</TableHead>
        <TableHead>Habilidade</TableHead>
        <TableHead className="text-center">Questões</TableHead>
        <TableHead className="text-center">Pontuação</TableHead>
        <TableHead className="text-center">Percentual</TableHead>
        <TableHead>Data e hora</TableHead>
        <TableHead className="text-center">Duração</TableHead>
        <TableHead className="pr-3 text-right">Ações</TableHead>
      </TableRow>
    </TableHeader>
  )
}
