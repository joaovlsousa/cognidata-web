import { MenuIcon } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { SidebarContent } from './sidebar-content'

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col justify-between gap-y-10 border-r p-4 lg:flex">
        <SidebarContent />
      </aside>

      <div className="sticky top-0 z-40 flex h-14 items-center border-b bg-background px-4 lg:hidden">
        <Sheet open={isOpen} onOpenChange={(open) => setIsOpen(open)}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Abrir menu de navegação"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>

          <SheetContent side="left" className="w-72 max-w-[85vw] p-0">
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <aside className="flex h-full flex-1 flex-col justify-between gap-y-10 p-4">
              <SidebarContent onNavigate={() => setIsOpen(false)} />
            </aside>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}
