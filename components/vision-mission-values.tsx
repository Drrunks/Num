import { Card, CardContent } from "@/components/ui/card"
import { Eye, Target, Heart } from "lucide-react"

export function VisionMissionValues() {
  return (
    <section className="py-24 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Notre philosophie
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les valeurs qui guident chacune de nos actions et projets
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vision */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Eye className="w-8 h-8 text-primary" />
              </div>

              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">Notre Vision</h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Devenir la référence en matière de solutions numériques créatives, en aidant les entreprises à se
                démarquer dans un monde digital en constante évolution.
              </p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Leadership créatif
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Innovation constante
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Impact durable
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mission */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Target className="w-8 h-8 text-primary" />
              </div>

              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">Notre Mission</h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Accompagner nos clients dans leur transformation digitale en créant des expériences visuelles et
                techniques exceptionnelles qui génèrent des résultats mesurables.
              </p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Solutions sur-mesure
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Résultats mesurables
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Accompagnement complet
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Heart className="w-8 h-8 text-primary" />
              </div>

              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">Nos Valeurs</h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                L'authenticité, la créativité et l'excellence technique sont au cœur de notre approche. Nous croyons en
                la puissance de la collaboration et de l'innovation.
              </p>

              <div className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Authenticité
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Excellence technique
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                  Esprit d'équipe
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
