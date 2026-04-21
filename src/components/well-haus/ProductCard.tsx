import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import type { Product } from '@/lib/mock-data'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
        <CardContent className="p-0">
          <div className="relative overflow-hidden bg-muted aspect-[4/5]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {product.badge && (
              <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold">
                {product.badge}
              </div>
            )}
          </div>
          <div className="p-4">
            <p className="text-accent text-xs font-medium mb-1">
              {product.brand}
            </p>
            <h3 className="font-heading text-sm font-medium line-clamp-2 mb-2">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">
                ${product.price.toFixed(2)}
              </span>
              {product.rating && (
                <span className="text-xs text-muted-foreground">
                  ⭐ {product.rating}
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
