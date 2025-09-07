import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Target, Lightbulb, Heart, ArrowRight } from "lucide-react"

export function TeamValues() {
  const values = [
    {
      icon: Users,
      title: "Esprit d'équipe",
      description: "La collaboration et l'entraide sont au cœur de notre réussite collective.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons toujours la perfection dans chaque détail de nos réalisations.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Nous restons à la pointe des tendances et technologies pour vous offrir le meilleur.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "L'amour de notre métier transparaît dans chaque projet que nous réalisons.",
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="w-4 h-4 mr-2" />
              Nos valeurs
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-6">
              Ce qui nous unit et nous motive
            </h2>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Au-delà de nos compétences techniques, ce sont nos valeurs communes qui font la force de notre équipe et
              la qualité de nos réalisations.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Formation continue</h4>
                  <p className="text-muted-foreground text-sm">
                    Nous investissons constamment dans notre développement professionnel
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Écoute client</h4>
                  <p className="text-muted-foreground text-sm">
                    Votre satisfaction est notre priorité absolue dans chaque projet
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" className="group">
              Rejoindre notre équipe
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right Content - Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-md transition-all duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{value.title}</h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-heading font-bold text-3xl text-primary mb-2">5</div>
            <div className="text-muted-foreground text-sm">Experts passionnés</div>
          </div>
          <div>
            <div className="font-heading font-bold text-3xl text-primary mb-2">15+</div>
            <div className="text-muted-foreground text-sm">Années d'expérience cumulées</div>
          </div>
          <div>
            <div className="font-heading font-bold text-3xl text-primary mb-2">50+</div>
            <div className="text-muted-foreground text-sm">Projets réalisés ensemble</div>
          </div>
          <div>
            <div className="font-heading font-bold text-3xl text-primary mb-2">100%</div>
            <div className="text-muted-foreground text-sm">Clients satisfaits</div>
          </div>
        </div>
      </div>
    </section>
  )
}
