import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock, Users, Award, Lightbulb } from "lucide-react"
import Link from "next/link"

export function WhyChooseUs() {
  const advantages = [
    {
      icon: Clock,
      title: "Réactivité",
      description: "Réponse garantie sous 24h et respect des délais convenus",
    },
    {
      icon: Users,
      title: "Équipe dédiée",
      description: "5 experts spécialisés pour couvrir tous vos besoins créatifs",
    },
    {
      icon: Award,
      title: "Qualité premium",
      description: "Standards élevés et attention portée aux moindres détails",
    },
    {
      icon: Lightbulb,
      title: "Approche innovante",
      description: "Solutions créatives et technologies de pointe",
    },
  ]

  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2  rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
              Pourquoi nous choisir ?
            </div>
             <p className="my-8">Portée par une équipe jeune, innovante et passionnée, notre agence met son savoir-faire au service de projets ambitieux et authentiques. 
              Qu’il s’agisse d’accompagner des entrepreneurs, des PME ou de grandes marques, nous concevons des solutions sur mesure qui allient originalité, stratégie et performance, afin de propulser chaque identité au-devant de sa réussite.  
             </p>

            <Button size="lg" className="group" >
              <Link href="/devis">Démarrer un projet</Link>
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right Content - Advantages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {advantages.map((advantage, index) => (
              <Card key={index} className="group hover:shadow-md transition-all duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <advantage.icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{advantage.title}</h3>

                  <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
