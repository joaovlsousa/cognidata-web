import { createFileRoute, Link } from '@tanstack/react-router'
import { FlaskConicalIcon, LockIcon, ShieldCheckIcon } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { SignInForm } from './-components/sign-in-form'

export const Route = createFileRoute('/_public/sign-in/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <section className="grid grid-cols-1 gap-8 lg:flex lg:items-start lg:justify-between lg:gap-x-10">
      <div className="space-y-6">
        <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
          Acesse sua conta no CogniData
        </h2>
        <p className="font-medium text-muted-foreground leading-relaxed text-justify lg:pr-48">
          Faça login para gerenciar seus pacientes, aplicar avaliações,
          acompanhar resultados e indicadores com segurança e base cientifica.
        </p>

        <img
          src="/sign-in-illustration.svg"
          alt=""
          className="max-h-64 w-full object-contain object-left md:object-center lg:w-auto lg:object-left"
        />
      </div>

      <Card className="h-fit w-full lg:max-w-lg">
        <CardHeader className="justify-center">
          <Logo />
        </CardHeader>
        <CardContent>
          <SignInForm />
        </CardContent>
        <CardFooter>
          <div className="flex w-full flex-col items-center justify-between gap-y-6">
            <p className="text-sm font-medium text-muted-foreground">
              Ainda não possui acesso?{' '}
              <Link to="/sign-up" className="text-primary">
                Solicitar acesso
              </Link>
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-x-1">
                <ShieldCheckIcon className="size-4 text-primary" />
                <p className="text-xs font-medium text-muted-foreground">
                  Dados seguros
                </p>
              </div>
              <div className="flex items-center gap-x-1">
                <FlaskConicalIcon className="size-4 text-primary" />
                <p className="text-xs font-medium text-muted-foreground">
                  Base científica
                </p>
              </div>
              <div className="flex items-center gap-x-1">
                <LockIcon className="size-4 text-primary" />
                <p className="text-xs font-medium text-muted-foreground">
                  Conformidade com a LGPD
                </p>
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </section>
  )
}
