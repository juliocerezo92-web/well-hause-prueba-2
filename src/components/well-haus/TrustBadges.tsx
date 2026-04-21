import { Card, CardContent } from '@/components/ui/card'
import { trustBadges } from '@/lib/mock-data'

export function TrustBadges() {
  return (
    <div className="py-12 md:py-16 bg-muted">
      <div className="container-well">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustBadges.map((badge, idx) => (
            <Card key={idx} className="border-accent/30 hover:border-accent transition-colors">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">{badge.icon}</div>
                <h3 className="font-heading font-semibold mb-2 text-lg">
                  {badge.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {badge.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
