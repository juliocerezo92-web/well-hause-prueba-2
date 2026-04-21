import { processSteps } from '@/lib/mock-data'

export function StepsProcess() {
  return (
    <div className="py-12 md:py-16 bg-muted">
      <div className="container-well">
        <h2 className="heading-2 text-center mb-12">Cómo Funciona Well Haus</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map(step => (
            <div key={step.number} className="relative">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-heading text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="font-heading text-lg font-semibold text-center mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  {step.description}
                </p>
              </div>
              {step.number < processSteps.length && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-accent/30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
