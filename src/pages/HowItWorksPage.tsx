import { TopInfoBar, SiteHeader, SiteFooter, StepsProcess, SectionWrapper } from '@/components/well-haus'

export function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <h1 className="heading-1 text-center mb-6">Cómo Funciona Well Haus</h1>
        <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Descubre el proceso simple y seguro para obtener los mejores productos de belleza
          importados desde Sephora USA directamente en tu hogar.
        </p>
      </SectionWrapper>

      <StepsProcess />

      <SectionWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="heading-3 mb-4">¿Por qué elegir Well Haus?</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <h3 className="font-semibold mb-1">100% Originales</h3>
                  <p className="text-muted-foreground">
                    Compramos directamente en Sephora USA para garantizar autenticidad
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <h3 className="font-semibold mb-1">Precios Justos</h3>
                  <p className="text-muted-foreground">
                    Sin intermediarios, paga en tu moneda local sin sorpresas
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <h3 className="font-semibold mb-1">Envío Seguro</h3>
                  <p className="text-muted-foreground">
                    Consolidamos en Texas y enviamos con seguimiento a toda Latinoamérica
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">✓</span>
                <div>
                  <h3 className="font-semibold mb-1">Garantía de Compra</h3>
                  <p className="text-muted-foreground">
                    30 días de garantía de cambio si hay algún problema
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="heading-3 mb-4">Preguntas Frecuentes</h2>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-2">¿Cuáles son los países atendidos?</h3>
                <p className="text-muted-foreground text-sm">
                  Enviamos a Perú, Colombia, Ecuador, Argentina, Chile, México y Brasil
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-2">¿Qué tiempo demora el envío?</h3>
                <p className="text-muted-foreground text-sm">
                  Entre 7-15 días hábiles desde que confirmas tu pedido, según el país
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h3 className="font-semibold mb-2">¿Hay gastos adicionales?</h3>
                <p className="text-muted-foreground text-sm">
                  No, el precio que ves incluye todo. No hay sorpresas de aduanas o impuestos
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
