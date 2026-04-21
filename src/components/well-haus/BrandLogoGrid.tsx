import { brandsLogos } from '@/lib/mock-data'

export function BrandLogoGrid() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-well">
        <h2 className="heading-2 text-center mb-12">Marcas de Lujo</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {brandsLogos.map(brand => (
            <div
              key={brand}
              className="flex items-center justify-center p-6 bg-card rounded-lg border border-border hover:border-accent transition-colors"
            >
              <span className="font-heading font-semibold text-center text-foreground/70 text-sm md:text-base">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
