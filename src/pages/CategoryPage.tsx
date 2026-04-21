import { useParams } from 'react-router-dom'
import { TopInfoBar, SiteHeader, SiteFooter, ProductCard, SectionWrapper } from '@/components/well-haus'
import { mockProducts } from '@/lib/mock-data'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const products = mockProducts.filter(p => p.category === slug)

  const categoryTitles: Record<string, string> = {
    makeup: 'Makeup',
    skincare: 'Skincare',
    fragancias: 'Fragancias',
    cuerpo: 'Cuerpo',
  }

  const title = categoryTitles[slug || ''] || 'Categoría'

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <h1 className="heading-1 mb-4">{title}</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Descubre nuestra selección de productos en {title}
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
              No hay productos en esta categoría
            </p>
          </div>
        )}
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
