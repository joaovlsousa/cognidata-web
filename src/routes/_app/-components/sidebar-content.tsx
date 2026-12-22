import { Link, useLocation } from '@tanstack/react-router'
import { ClipboardCheckIcon, HomeIcon, UserIcon, UsersIcon } from 'lucide-react'
import { Suspense } from 'react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { UserButton } from './user-button'
import { UserButtonSkeleton } from './user-button-skeleton'

const links = [
  {
    label: 'Visão geral',
    href: '/dashboard',
    icon: HomeIcon,
  },
  {
    label: 'Pacientes',
    href: '/patients',
    icon: UsersIcon,
  },
  {
    label: 'Aplicações',
    href: '/sessions',
    icon: ClipboardCheckIcon,
  },
  {
    label: 'Seu perfil',
    href: '/profile',
    icon: UserIcon,
  },
]

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation()

  return (
    <>
      <Logo />

      <nav className="flex flex-1 flex-col gap-y-2">
        {links.map((link) => (
          <Link key={link.href} to={link.href} onClick={onNavigate}>
            <Button
              variant={link.href === pathname ? 'default' : 'ghost'}
              size="lg"
              className="w-full justify-start gap-3"
            >
              <link.icon />
              <span>{link.label}</span>
            </Button>
          </Link>
        ))}
      </nav>

      <section className="grid h-16 w-full min-w-0 grid-rows-1 place-items-center">
        <Suspense fallback={<UserButtonSkeleton />}>
          <UserButton />
        </Suspense>
      </section>
    </>
  )
}
