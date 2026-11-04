import { Link } from '@tanstack/react-router'
import {
  ListChecksIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCogCornerIcon,
} from 'lucide-react'
import { Logo } from '@/components/logo'

export function Footer() {
  return (
    <footer className="py-4 border-t">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-0">
        <section className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground font-medium">
            Tecnologia e ciência a serviço da prática clínica. <br /> Dados que
            geram insights que transformam vidas.
          </p>
          <p className="text-sm text-muted-foreground font-medium">
            &copy; {new Date().getFullYear()} CogniData. Todos os direitos
            reservados.
          </p>
        </section>

        <section className="space-y-3 md:px-4 lg:px-12">
          <h4 className="text-lg font-semibold">Fale conosco</h4>

          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-x-2">
              <MailIcon className="size-4 mt-0.75 shrink-0 text-primary" />
              <p>coord.computacao.ccea@setor.uepb.edu.br</p>
            </li>
            <li className="flex items-center gap-x-2">
              <PhoneIcon className="size-4 shrink-0 text-primary" />
              <p>(83) 9 8765-4321</p>
            </li>
            <li className="flex items-start gap-x-2">
              <MapPinIcon className="size-5 shrink-0 text-primary" />
              <p>
                R. Alfredo Lustosa Cabral, S/N - Salgadinho, Patos - PB,
                58706-550, Brasil
              </p>
            </li>
          </ul>
        </section>

        <section className="space-y-3 md:px-4 lg:px-12 md:col-span-2 lg:col-span-1">
          <h4 className="text-lg font-semibold">Institucional</h4>

          <ul className="space-y-3 text-sm text-primary">
            <li>
              <Link to="/terms" className="flex items-center gap-x-2">
                <ShieldCogCornerIcon className="size-4 shrink-0" />
                <span>Termos de uso</span>
              </Link>
            </li>

            <li>
              <Link to="/privacy" className="flex items-center gap-x-2">
                <ListChecksIcon className="size-4 shrink-0" />
                <span>Políticas de privacidade</span>
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  )
}
