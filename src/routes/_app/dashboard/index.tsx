import { createFileRoute, Link } from '@tanstack/react-router'
import { DownloadIcon, UserPlusIcon } from 'lucide-react'
import { Suspense } from 'react'
import { ThetaLineChart } from '@/components/charts/theta-line-chart'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AppHeader } from '../-components/app-header'
import { MetadataSection } from '../-components/metadata-section'
import { SessionsAverageChart } from './-components/sessions-average-chart'
import { SessionsAverageChartSkeleton } from './-components/sessions-average-chart-skeleton'

export const Route = createFileRoute('/_app/dashboard/')({
  component: RouteComponent,
})

const data = [
  { item: 'Item 1', theta: -1.2, difficulty: -0.3 },
  { item: 'Item 2', theta: 1.8, difficulty: 0.4 },
  { item: 'Item 3', theta: 0.2, difficulty: 0.1 },
  { item: 'Item 4', theta: -0.8, difficulty: 0.3 },
  { item: 'Item 5', theta: 1.5, difficulty: 0.9 },
]

function RouteComponent() {
  return (
    <div className="space-y-10">
      <AppHeader title="Olá! Bem-vindo(a) ao seu painel clínico." />

      <section className="grid grid-cols-3 items-start gap-6">
        <div className="col-span-2 space-y-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Evolução da habilidade estimada</CardTitle>
              <CardDescription>
                Média da evolução, para cada tarefa, da dificuldade do item de
                acordo com a habilidade estimada dos pacientes.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <ThetaLineChart data={data} />
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Habilidades estimadas</CardTitle>
              <CardDescription>
                Média das habilidades estimadas de todos os pacientes.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Suspense fallback={<SessionsAverageChartSkeleton />}>
                <SessionsAverageChart />
              </Suspense>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>Acesso rápido</CardTitle>
            </CardHeader>

            <CardContent className="grid auto-rows-auto gap-3">
              <Link to="/patients/new">
                <Button variant="outline" size="lg" className="w-full">
                  <UserPlusIcon />
                  <span>Novo paciente</span>
                </Button>
              </Link>

              <Link to="/patients/import">
                <Button variant="outline" size="lg" className="w-full">
                  <DownloadIcon />
                  <span>Importar pacientes</span>
                </Button>
              </Link>
            </CardContent>
          </Card>

          <MetadataSection orientation="vertical" className="gap-6" />
        </div>
      </section>
    </div>
  )
}
