import { useState } from 'react'
import { TopInfoBar, SiteHeader, SiteFooter, SectionWrapper } from '@/components/well-haus'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin } from 'lucide-react'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Gracias por tu mensaje. Nos pondremos en contacto pronto.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopInfoBar />
      <SiteHeader />

      <SectionWrapper>
        <h1 className="heading-1 text-center mb-6">Contáctanos</h1>
        <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Estamos aquí para ayudarte. Completa el formulario o usa una de nuestras
          opciones de contacto
        </p>
      </SectionWrapper>

      <SectionWrapper className="bg-muted">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="p-6 bg-card rounded-lg text-center">
            <Mail className="h-8 w-8 mx-auto mb-4 text-accent" />
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-muted-foreground text-sm mb-2">
              hola@wellhaus.com
            </p>
            <p className="text-xs text-muted-foreground">
              Respondemos en 24 horas
            </p>
          </div>

          <div className="p-6 bg-card rounded-lg text-center">
            <Phone className="h-8 w-8 mx-auto mb-4 text-accent" />
            <h3 className="font-semibold mb-2">Teléfono</h3>
            <p className="text-muted-foreground text-sm mb-2">
              +1 (XXX) XXX-XXXX
            </p>
            <p className="text-xs text-muted-foreground">
              Lunes a Viernes 9am-6pm
            </p>
          </div>

          <div className="p-6 bg-card rounded-lg text-center">
            <MapPin className="h-8 w-8 mx-auto mb-4 text-accent" />
            <h3 className="font-semibold mb-2">Ubicación</h3>
            <p className="text-muted-foreground text-sm mb-2">
              Texas, USA
            </p>
            <p className="text-xs text-muted-foreground">
              Centro de consolidación
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Nombre</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Asunto</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="¿En qué podemos ayudarte?"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Mensaje</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Cuéntanos tu pregunta o comentario..."
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="btn-primary w-full md:w-auto"
            >
              Enviar Mensaje
            </Button>
          </form>
        </div>
      </SectionWrapper>

      <SiteFooter />
    </div>
  )
}
