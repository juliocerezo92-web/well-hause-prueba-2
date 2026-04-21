import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  TopInfoBar,
  SiteHeader,
  SiteFooter,
  ProductCard,
  CategoryCard,
  BrandLogoGrid,
  TrustBadges,
  StepsProcess,
  ReviewCard,
  SectionWrapper,
} from '@/components/well-haus'
import { Button } from '@/components/ui/button'
import { mockProducts, categoryImages, heroImage, editorialImage, faqItems, shippingTimes } from '@/lib/mock-data'

export function HomePage() {
  const categories = [
    { slug: 'makeup', title: 'Makeup' },
    { slug: 'skincare', title: 'Skincare' },
    { slug: 'fragancias', title: 'Fragancias' },
    { slug: 'cuerpo', title: 'Cuerpo' },
  ]

  const bestSellers = mockProducts.slice(0, 6)
  const newProducts = mockProducts.slice(3, 9)
  const skincareProducts = mockProducts.filter(p => p.category === 'skincare').slice(0, 6)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative w-full h-96 md:h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroImage}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative z-10 text-center text-primary-foreground px-4">
          <h1 className="heading-1 text-primary-foreground mb-4">
            Elevated beauty en un click.
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-95">
            Descubre las mejores marcas de belleza premium importadas desde Sephora USA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-primary">Explorar Makeup</Button>
            <Button className="btn-secondary">Explorar Skincare</Button>
          </div>
        </div>
      </section>

      {/* Brand Logo Grid */}
      <BrandLogoGrid />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Categories */}
      <SectionWrapper>
        <h2 className="heading-2 text-center mb-12">Categorías</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map(cat => (
            <CategoryCard
              key={cat.slug}
              slug={cat.slug}
              title={cat.title}
              image={categoryImages[cat.slug as keyof typeof categoryImages]}
            />
          ))}
        </div>
      </SectionWrapper>

      {/* Products Tabs */}
      <SectionWrapper className="bg-muted">
        <h2 className="heading-2 text-center mb-12">Productos Destacados</h2>
        <Tabs defaultValue="bestsellers" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mx-auto max-w-md mb-12">
            <TabsTrigger value="bestsellers">Más Vendidos</TabsTrigger>
            <TabsTrigger value="new">Novedades</TabsTrigger>
            <TabsTrigger value="skincare">Skincare</TabsTrigger>
          </TabsList>

          <TabsContent value="bestsellers">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestSellers.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="new">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="skincare">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skincareProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </SectionWrapper>

      {/* Editorial Banner */}
      <section className="py-12 md:py-20">
        <div className="container-well">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <img
              src={editorialImage}
              alt="Editorial"
              className="rounded-lg"
              loading="lazy"
            />
            <div>
              <h2 className="heading-2 mb-6">Tu Rutina de Belleza, Simplificada</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Accede a los mejores productos de belleza del mundo sin intermediarios. 
                Compramos directamente en Sephora USA para garantizar autenticidad y precios justos.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Envío seguro a toda Latinoamérica</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Productos 100% originales</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span>Precios en tu moneda local</span>
                </li>
              </ul>
              <Button size="lg" className="btn-primary">
                Conocer Más
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <StepsProcess />

      {/* Shipping Times */}
      <SectionWrapper>
        <h2 className="heading-2 text-center mb-12">Tiempos de Envío</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-semibold">País</th>
                <th className="text-left py-3 px-4 font-semibold">Tiempo Estimado</th>
              </tr>
            </thead>
            <tbody>
              {shippingTimes.map((shipping, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted transition">
                  <td className="py-4 px-4">{shipping.country}</td>
                  <td className="py-4 px-4 text-accent font-medium">{shipping.days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionWrapper>

      {/* Reviews */}
      <ReviewCard />

      {/* FAQ */}
      <SectionWrapper className="bg-muted">
        <h2 className="heading-2 text-center mb-12">Preguntas Frecuentes</h2>
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible>
            {faqItems.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
