import { Link } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'

interface CategoryCardProps {
  slug: string
  title: string
  image: string
}

export function CategoryCard({ slug, title, image }: CategoryCardProps) {
  return (
    <Link to={`/category/${slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
        <CardContent className="p-0 relative h-64 md:h-72">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-foreground/30 hover:bg-foreground/40 transition-colors flex items-end justify-start p-6">
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-primary-foreground">
              {title}
            </h3>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
