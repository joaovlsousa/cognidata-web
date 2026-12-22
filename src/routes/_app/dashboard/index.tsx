import { createFileRoute, Link } from '@tanstack/react-router'
import { DownloadIcon, UserPlusIcon } from 'lucide-react'
import { Suspense } from 'react'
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
import { ItemsAverageCard } from './-components/items-average-card'
import { SessionsAverageChart } from './-components/sessions-average-chart'
import { SessionsAverageChartSkeleton } from './-components/sessions-average-chart-skeleton'

export const Route = createFileRoute('/_app/dashboard/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="space-y-10">
      <AppHeader title="Olá! Bem-vindo(a) ao seu painel clínico." />

      <section className="grid grid-cols-1 items-start gap-6 md:grid-cols-3">
        <div className="space-y-6 md:col-span-2">
          <ItemsAverageCard />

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
