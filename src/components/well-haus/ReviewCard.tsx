import { Card, CardContent } from '@/components/ui/card'
import { reviews } from '@/lib/mock-data'

export function ReviewCard() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-well">
        <h2 className="heading-2 text-center mb-12">Lo Que Nuestros Clientes Dicen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reviews.map((review, idx) => (
            <Card key={idx} className="border-accent/20 hover:border-accent/50 transition-colors">
              <CardContent className="p-6">
                <p className="text-sm mb-6 text-muted-foreground italic">
                  "{review.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm">{review.author}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-yellow-400">⭐</span>
                      ))}
                    </div>
                  </div>
                  <span className="text-2xl">{review.country}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
