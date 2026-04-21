import { Link } from 'react-router-dom'
import { Facebook, Instagram, Twitter, YouTube } from 'lucide-react'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-primary-foreground mt-20">
      <div className="container-well py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-4">
              Well Haus
            </h3>
            <p className="text-sm opacity-80">
              Belleza premium importada desde Sephora USA hacia Latinoamérica.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Enlaces</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <Link to="/concept-b" className="hover:text-accent transition">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/como-funciona" className="hover:text-accent transition">
                  Cómo Funciona
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-accent transition">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-accent transition">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Countries */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Países Atendidos</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Perú 🇵🇪</li>
              <li>Colombia 🇨🇴</li>
              <li>Ecuador 🇪🇨</li>
              <li>Argentina 🇦🇷</li>
              <li>Chile 🇨🇱</li>
              <li>México 🇲🇽</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Síguenos</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="opacity-80 hover:opacity-100 transition"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="opacity-80 hover:opacity-100 transition"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="opacity-80 hover:opacity-100 transition"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="opacity-80 hover:opacity-100 transition"
                aria-label="YouTube"
              >
                <YouTube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm opacity-70">
          <p>&copy; {currentYear} Well Haus. Todos los derechos reservados.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:opacity-100 transition">
              Privacidad
            </a>
            <a href="#" className="hover:opacity-100 transition">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
