export function TopInfoBar() {
  const messages = [
    '✈️ Envío internacional a Latinoamérica',
    '🛍️ 100% productos originales de Sephora USA',
    '📦 Consolidación segura en Texas',
    '💳 Paga en tu moneda local',
  ]

  return (
    <div className="relative overflow-hidden bg-foreground text-primary-foreground py-3">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...messages, ...messages].map((message, idx) => (
          <span
            key={idx}
            className="px-8 text-sm md:text-base font-body"
          >
            {message}
          </span>
        ))}
      </div>
    </div>
  )
}
