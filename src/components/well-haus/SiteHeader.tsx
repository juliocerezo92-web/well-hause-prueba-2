import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { CartDrawer } from './CartDrawer'
import { useMediaQuery } from '@/hooks/use-media-query'

const navLinks = [
  { label: 'Inicio', href: '/concept-b' },
  { label: 'Makeup', href: '/category/makeup' },
  { label: 'Skincare', href: '/category/skincare' },
  { label: 'Marcas', href: '/brand/all' },
  { label: 'Contáctanos', href: '/contacto' },
]

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isMobile = !useMediaQuery('(min-width: 1024px)')

  return (
    <>
      {/* Row 1: Search, Logo, Cart/Menu */}
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="container-well flex items-center justify-between h-16">
          <Button variant="ghost" size="icon" aria-label="Búsqueda">
            <Search className="h-5 w-5" />
          </Button>

          <Link
            to="/concept-b"
            className="flex-1 text-center font-heading text-2xl font-semibold text-foreground hover:opacity-80 transition"
          >
            Well Haus
          </Link>

          <div className="flex items-center gap-2">
            <CartDrawer />
            {isMobile && (
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Menú</SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col gap-4 mt-8">
                    {navLinks.map(link => (
                      <Link
                        key={link.href}
                        to={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-lg font-medium hover:text-accent transition"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                </SheetContent>
              </Sheet>
            )}
          </div>
        </div>

        {/* Row 2: Desktop Navigation */}
        {!isMobile && (
          <div className="border-t border-border">
            <nav className="container-well h-12 flex items-center justify-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-medium hover:text-accent transition relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all" />
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
