import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Palette, Eye, Video, Code, ArrowRight } from "lucide-react"
import Link from "next/link"

export function ServicesGrid() {
  const services = [
    {
      icon: Palette,
      title: "Design graphique",
      description: "Création d'identités visuelles, logos, supports print et digitaux qui marquent les esprits.",
      features: ["Creation Logo","Identité visuelle", "Flyers", "Affiche","Et tout en support graphique"],
      color: "from-blue-500/10 to-cyan-500/10",
      iconColor: "text-blue-600",
      slug: "design-graphique",
    },
    {
      icon: Video,
      title: "Montage vidéo",
      description: "Production et montage de contenus vidéo professionnels pour tous vos besoins.",
      features: ["Montage professionnel", "Motion design", "Vidéos promotionnelles", "Contenus sociaux"],
      color: "from-green-500/10 to-emerald-500/10",
      iconColor: "text-green-600",
      slug: "montage-video",
    },
    {
      icon: Code,
      title: "Développement web",
      description: "Création de sites web modernes, performants et optimisés pour tous les appareils.",
      features: ["Sites vitrine", "E-commerce", "Applications web", "Optimisation SEO"],
      color: "from-orange-500/10 to-red-500/10",
      iconColor: "text-orange-600",
      slug: "developpement-web",
    },
  ]

  return (
    <section className="py-10 sm:py-16 lg:py-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Notre expertise à votre service
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Chaque service est pensé pour répondre à vos besoins spécifiques avec excellence et créativité
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20 overflow-hidden hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 sm:p-8">
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className={`w-6 h-6 sm:w-8 sm:h-8 ${service.iconColor}`} />
                </div>

                <h3 className="font-heading font-bold text-xl sm:text-2xl text-foreground mb-3 sm:mb-4">
                  {service.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                  {service.description}
                </p>

                <div className="space-y-2 mb-4 sm:mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
