interface SectionWrapperProps {
  children: React.ReactNode
  className?: string
  id?: string
}

export function SectionWrapper({
  children,
  className = '',
  id,
}: SectionWrapperProps) {
  return (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
      <div className="container-well">{children}</div>
    </section>
  )
}
