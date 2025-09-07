import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Lightbulb, Palette, Rocket } from "lucide-react"

export function ProcessSection() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Écoute & Analyse",
      description: "Nous analysons vos besoins, votre marché et vos objectifs pour définir la stratégie optimale.",
      step: "01",
    },
    {
      icon: Lightbulb,
      title: "Conception & Stratégie",
      description: "Élaboration du concept créatif et de la stratégie de mise en œuvre de votre projet.",
      step: "02",
    },
    {
      icon: Palette,
      title: "Création & Développement",
      description: "Réalisation de votre projet avec un suivi constant et des validations à chaque étape.",
      step: "03",
    },
    {
      icon: Rocket,
      title: "Livraison & Suivi",
      description: "Mise en ligne, formation et accompagnement pour assurer le succès de votre projet.",
      step: "04",
    },
  ]

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Notre processus de travail
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une méthodologie éprouvée pour garantir le succès de chaque projet
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 relative">
              <CardContent className="p-6 text-center">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                    {step.step}
                  </div>
                </div>

                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-4 group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">{step.title}</h3>

                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </CardContent>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="w-8 h-0.5 bg-border"></div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
