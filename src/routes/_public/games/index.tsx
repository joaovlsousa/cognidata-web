import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { InfoCard } from '../-components/info-card'
import { habilities, reportFeatures, steps } from './-data'

export const Route = createFileRoute('/_public/games/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-[40%_1fr] lg:gap-x-6">
        <div className="space-y-6">
          <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
            Jogos educativos que engajam e geram indicadores confiáveis.
          </h2>
          <p className="font-medium text-muted-foreground leading-relaxed text-justify lg:pr-7">
            O CogniData integra jogos baseados em evidências com coleta de dados
            psicométricos, oferecendo avaliações lúdicas, precisas e confiáveis
            para apoiar a prática clinica e o acompanhamento de resultados.
          </p>

          <div>
            <Link to="/sign-up" className="block w-full sm:w-fit">
              <Button size="lg" className="w-full px-10 sm:w-auto">
                Solicitar acesso
              </Button>
            </Link>
          </div>
        </div>

        <img
          src="/game-image.png"
          alt="Imagem da plataforma"
          loading="eager"
          className="aspect-video w-full rounded-xl object-cover shadow-md"
        />
      </section>

      <section className="space-y-3">
        <h3 className="text-2xl font-bold">Habilidades avaliadas no jogo</h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
          {habilities.map((hability) => (
            <InfoCard
              key={hability.title}
              icon={hability.icon}
              title={hability.title}
              description={hability.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-2xl font-bold">
          Como os dados chegam no CogniData
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {steps.map((step) => (
            <InfoCard
              key={step.title}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-2xl font-bold">Galeria da experiência</h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6">
          <img
            src="/gallery-1.jpeg"
            alt="Imagem do jogo"
            className="aspect-video w-full rounded-xl object-cover shadow-md"
          />
          <img
            src="/gallery-2.jpeg"
            alt="Imagem do jogo"
            className="aspect-video w-full rounded-xl object-cover shadow-md"
          />
          <img
            src="/gallery-3.jpeg"
            alt="Imagem do jogo"
            className="aspect-video w-full rounded-xl object-cover shadow-md"
          />
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-2xl font-bold">
          O que o psicólogo recebe ao final
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {reportFeatures.map((reportFeature) => (
            <InfoCard
              key={reportFeature.title}
              icon={reportFeature.icon}
              title={reportFeature.title}
              description={reportFeature.description}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
