import { useParams } from 'react-router-dom'
import { TopInfoBar, SiteHeader, SiteFooter, SectionWrapper } from '@/components/well-haus'
import { Button } from '@/components/ui/button'
import { mockProducts } from '@/lib/mock-data'

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = mockProducts.find(p => p.slug === slug)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <TopInfoBar />
        <SiteHeader />
        <SectionWrapper>
          <div className="text-center py-20">
            <h1 className="heading-2 mb-4">Producto no encontrado</h1>
          </div>
        </SectionWrapper>
        <SiteFooter />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full max-w-md rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-accent text-sm font-medium mb-2">{product.brand}</p>
            <h1 className="heading-2 mb-4">{product.name}</h1>

            {product.description && (
              <p className="text-muted-foreground mb-6">{product.description}</p>
            )}

            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-4xl font-bold text-accent mb-2">
                ${product.price.toFixed(2)}
              </p>
              {product.rating && (
                <div className="flex items-center gap-2">
                  <span className="text-lg">⭐ {product.rating}</span>
                  <span className="text-muted-foreground">(143 reseñas)</span>
                </div>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <h3 className="font-semibold mb-2">Especificaciones</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Categoría: {product.category}</li>
                  <li>• Marca: {product.brand}</li>
                  <li>• Disponibilidad: En Stock</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-primary flex-1">
                Agregar al Carrito
              </Button>
              <Button size="lg" className="btn-secondary flex-1">
                Comprar Ahora
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <h3 className="font-semibold mb-4">Política de compra</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Envío seguro a toda Latinoamérica</li>
                <li>✓ 30 días de garantía de cambio</li>
                <li>✓ Producto 100% original</li>
                <li>✓ Comprado directamente en Sephora USA</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
