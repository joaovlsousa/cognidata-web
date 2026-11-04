import { Link } from '@tanstack/react-router'
import { MenuIcon, XIcon } from 'lucide-react'
import { useState } from 'react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { Navbar } from './navbar'

export function Header() {
  const { token } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed z-20 h-18 w-full border-b bg-background shadow">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-x-4 lg:flex">
          <Navbar />

          <div className="flex gap-x-4">
            <Link to={token ? '/dashboard' : '/sign-in'}>
              <Button variant="outline" size="lg" className="px-6">
                {token ? 'Ir para o painel' : 'Entrar'}
              </Button>
            </Link>
            <Link to="/sign-up">
              <Button size="lg" className="px-6">
                Solicitar acesso
              </Button>
            </Link>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <XIcon /> : <MenuIcon />}
        </Button>
      </div>

      {isMenuOpen && (
        <div className="border-b bg-background px-4 py-4 shadow-md sm:px-6 lg:hidden">
          <div className="flex flex-col gap-4">
            <Navbar
              orientation="vertical"
              onNavigate={() => setIsMenuOpen(false)}
            />
            <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row">
              <Link
                to={token ? '/dashboard' : '/sign-in'}
                className="w-full sm:w-auto"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full px-6 sm:w-auto"
                >
                  {token ? 'Ir para o painel' : 'Entrar'}
                </Button>
              </Link>
              <Link
                to="/sign-up"
                className="w-full sm:w-auto"
                onClick={() => setIsMenuOpen(false)}
              >
                <Button size="lg" className="w-full px-6 sm:w-auto">
                  Solicitar acesso
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
