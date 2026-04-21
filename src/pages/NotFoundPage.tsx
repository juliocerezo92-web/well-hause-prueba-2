import { Link } from 'react-router-dom'
import { TopInfoBar, SiteHeader, SiteFooter, SectionWrapper } from '@/components/well-haus'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-1 mb-4">404</h1>
          <h2 className="heading-2 mb-4">Página no encontrada</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md">
            La página que buscas no existe o ha sido movida. Pero no te preocupes,
            podemos ayudarte a encontrar lo que necesitas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/concept-b">
              <Button className="btn-primary">Ir al Inicio</Button>
            </Link>
            <Link to="/category/makeup">
              <Button className="btn-secondary">Ver Productos</Button>
            </Link>
          </div>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
