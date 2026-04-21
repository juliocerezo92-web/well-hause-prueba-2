import { TopInfoBar, SiteHeader, SiteFooter, SectionWrapper } from '@/components/well-haus'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { faqItems } from '@/lib/mock-data'

export function FAQPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <h1 className="heading-1 text-center mb-6">Preguntas Frecuentes</h1>
        <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Encuentra respuestas a las preguntas más comunes sobre Well Haus
        </p>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible>
            {faqItems.map((item, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`}>
                <AccordionTrigger className="text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-16 p-8 bg-muted rounded-lg text-center">
          <h2 className="heading-3 mb-4">¿Aún tienes preguntas?</h2>
          <p className="text-muted-foreground mb-6">
            No dudes en contactarnos. Nuestro equipo está listo para ayudarte
          </p>
          <a href="/contacto" className="inline-block px-6 py-3 bg-foreground text-primary-foreground rounded-full hover:opacity-90 transition">
            Contactar
          </a>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
