import { useParams } from 'react-router-dom'
import { TopInfoBar, SiteHeader, SiteFooter, ProductCard, SectionWrapper } from '@/components/well-haus'
import { mockProducts, brandsLogos } from '@/lib/mock-data'

export function BrandPage() {
  const { slug } = useParams<{ slug: string }>()

  const products =
    slug === 'all'
      ? mockProducts
      : mockProducts.filter(p => p.brand.toLowerCase() === slug?.toLowerCase())

  const brandName = slug === 'all' ? 'Todas las Marcas' : slug

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <h1 className="heading-1 mb-4">{brandName}</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Descubre la colección completa de {brandName}
        </p>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No hay productos de esta marca
            </p>
          </div>
        )}

        {slug === 'all' && (
          <div className="mt-20">
            <h2 className="heading-2 text-center mb-12">Nuestras Marcas</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {brandsLogos.map(brand => (
                <div
                  key={brand}
                  className="p-6 bg-card rounded-lg border border-border text-center hover:border-accent transition"
                >
                  <p className="font-semibold">{brand}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
