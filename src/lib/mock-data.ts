export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  price: number
  image: string
  badge?: string
  category: 'makeup' | 'skincare' | 'fragancias' | 'cuerpo'
  description?: string
  rating?: number
}

export const mockProducts: Product[] = [
  {
    id: '1',
    slug: 'charlotte-tilbury-magic-cream',
    name: 'Magic Cream',
    brand: 'Charlotte Tilbury',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=500&fit=crop',
    badge: 'Bestseller',
    category: 'skincare',
    description: 'Crema hidratante de lujo con ingredientes premium',
    rating: 4.8,
  },
  {
    id: '2',
    slug: 'hourglass-ambient-lighting-palette',
    name: 'Ambient Lighting Palette',
    brand: 'Hourglass',
    price: 58.00,
    image: 'https://images.unsplash.com/photo-1577829552014-e02fdc95c4a1?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Paleta de iluminación con 3 acabados profesionales',
    rating: 4.9,
  },
  {
    id: '3',
    slug: 'fenty-beauty-pro-filt-foundation',
    name: 'Pro Filt\'r Foundation',
    brand: 'Fenty Beauty',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1597318911409-e0a1ab27fd38?w=400&h=500&fit=crop',
    badge: 'Nuevo',
    category: 'makeup',
    description: 'Base de maquillaje de larga duración con 50 tonos',
    rating: 4.7,
  },
  {
    id: '4',
    slug: 'drunk-elephant-c-firma',
    name: 'C-Firma Fresh Serum',
    brand: 'Drunk Elephant',
    price: 80.00,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=500&fit=crop',
    category: 'skincare',
    description: 'Suero vitamínico con vitamina C pura',
    rating: 4.6,
  },
  {
    id: '5',
    slug: 'rare-beauty-liquid-blush',
    name: 'Soft Pinch Liquid Blush',
    brand: 'Rare Beauty',
    price: 20.00,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd3b2b7?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Rubor líquido con acabado natural y duradero',
    rating: 4.8,
  },
  {
    id: '6',
    slug: 'rhode-peptide-lip-treatment',
    name: 'Peptide Lip Treatment',
    brand: 'Rhode',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop',
    badge: 'Top Seller',
    category: 'skincare',
    description: 'Tratamiento labial con péptidos y ceramidas',
    rating: 4.9,
  },
  {
    id: '7',
    slug: 'charlotte-tilbury-red-carpet',
    name: 'Red Carpet Red Lipstick',
    brand: 'Charlotte Tilbury',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1586985289688-cacac614127f?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Labial rojo clásico con acabado satinado',
    rating: 4.7,
  },
  {
    id: '8',
    slug: 'hourglass-blur-setting-powder',
    name: 'Veil Setting Powder',
    brand: 'Hourglass',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1631214174585-fe5582dc5d4e?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Polvo traslúcido que difumina líneas finas',
    rating: 4.8,
  },
  {
    id: '9',
    slug: 'fenty-beauty-pro-filt-concealer',
    name: 'Pro Filt\'r Soft Matte Longwear',
    brand: 'Fenty Beauty',
    price: 26.00,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd3b2b7?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Corrector de larga duración con acabado mate suave',
    rating: 4.6,
  },
  {
    id: '10',
    slug: 'drunk-elephant-babyfacial',
    name: 'BabyFacial',
    brand: 'Drunk Elephant',
    price: 60.00,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=500&fit=crop',
    badge: 'Bestseller',
    category: 'skincare',
    description: 'Tratamiento exfoliante químico resurfactante',
    rating: 4.7,
  },
  {
    id: '11',
    slug: 'rare-beauty-concealer',
    name: 'Liquid Concealer',
    brand: 'Rare Beauty',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd3b2b7?w=400&h=500&fit=crop',
    category: 'makeup',
    description: 'Corrector líquido con cobertura media a completa',
    rating: 4.5,
  },
  {
    id: '12',
    slug: 'rhode-barrier-repair-moisturizer',
    name: 'Barrier Repair Moisturizer',
    brand: 'Rhode',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=500&fit=crop',
    category: 'skincare',
    description: 'Humectante reparador con ceramidas',
    rating: 4.8,
  },
]

export const categoryImages: Record<string, string> = {
  makeup: 'https://images.unsplash.com/photo-1577829552014-e02fdc95c4a1?w=600&h=600&fit=crop',
  skincare: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop',
  fragancias: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=600&h=600&fit=crop',
  cuerpo: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop',
}

export const heroImage =
  'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1920&fit=crop'

export const editorialImage =
  'https://images.unsplash.com/photo-1609635402440-d30f5a18838f?w=800&fit=crop'

export const brandsLogos = [
  'Charlotte Tilbury',
  'Hourglass',
  'Rare Beauty',
  'Fenty Beauty',
  'Rhode',
  'Drunk Elephant',
]

export const trustBadges = [
  {
    icon: '✓',
    title: '100% Original',
    description: 'Productos auténticos directamente de marcas oficiales',
  },
  {
    icon: '🛍️',
    title: 'Compramos en Sephora USA',
    description: 'Garantizamos autenticidad en cada compra',
  },
  {
    icon: '📦',
    title: 'Consolidación en Texas',
    description: 'Centro logístico seguro para tus pedidos',
  },
  {
    icon: '💱',
    title: 'Pagas en tu Moneda',
    description: 'Precios locales sin sorpresas de cambio',
  },
]

export const shippingTimes: Array<{ country: string; days: string }> = [
  { country: 'Perú', days: '7-10 días' },
  { country: 'Colombia', days: '7-10 días' },
  { country: 'Ecuador', days: '7-10 días' },
  { country: 'Argentina', days: '10-14 días' },
  { country: 'Chile', days: '10-14 días' },
  { country: 'México', days: '8-12 días' },
  { country: 'Brasil', days: '12-15 días' },
]

export const processSteps = [
  {
    number: 1,
    title: 'Eliges',
    description: 'Explora nuestro catálogo y selecciona los productos que deseas',
  },
  {
    number: 2,
    title: 'Compramos',
    description: 'Nosotros compramos en Sephora USA garantizando autenticidad',
  },
  {
    number: 3,
    title: 'Consolidamos',
    description: 'Recibimos y preparamos tu pedido en Texas',
  },
  {
    number: 4,
    title: 'Te Llega',
    description: 'Recibe tu pedido en tu domicilio de forma segura',
  },
]

export const faqItems = [
  {
    question: '¿Los productos son 100% originales?',
    answer:
      'Sí, todos nuestros productos son comprados directamente en Sephora USA. Garantizamos autenticidad en cada compra.',
  },
  {
    question: '¿Cuál es el tiempo de envío?',
    answer:
      'Los tiempos varían según el país. Generalmente entre 7-15 días hábiles desde que confirmas tu pedido.',
  },
  {
    question: '¿Puedo cambiar mi pedido después de confirmarlo?',
    answer:
      'Sí, siempre y cuando el pedido no haya sido enviado. Contáctanos lo antes posible para ayudarte.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer:
      'Aceptamos tarjetas de crédito, débito, transferencias bancarias y billeteras digitales según tu país.',
  },
  {
    question: '¿Hay garantía en los productos?',
    answer:
      'Sí, todos nuestros productos tienen la garantía del fabricante. Si hay algún defecto, nos encargamos del cambio.',
  },
]

export const reviews = [
  {
    quote:
      'Excelente calidad y entrega rápida. Los productos llegaron en perfecto estado. ¡Muy recomendado!',
    author: 'María García',
    country: '🇵🇪',
  },
  {
    quote:
      'Compré varios productos de skincare y notei resultados en 2 semanas. Me encantó la experiencia.',
    author: 'Ana Rodríguez',
    country: '🇨🇴',
  },
  {
    quote:
      'Las mejores marcas de Sephora al alcance. Precios justos y envío seguro. ¡Volveré a comprar!',
    author: 'Sofia López',
    country: '🇦🇷',
  },
  {
    quote:
      'Atención al cliente excelente. Me ayudaron a elegir los mejores productos para mi tipo de piel.',
    author: 'Lucia Martinez',
    country: '🇨🇱',
  },
]
