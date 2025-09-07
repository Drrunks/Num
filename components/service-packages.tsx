import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Package, Zap, FileText } from "lucide-react"
import Link from "next/link"

export function ServicePackages() {
  const packages = [
    {
      icon: Package,
      name: "Pack Essentiel",
      description: "Parfait pour démarrer votre présence numérique",
      price: "À partir de 20 000f",
      features: [
        "Logo + identité visuelle",
        "Site vitrine (5 pages)",
        "Optimisation mobile",
        "Formation à la gestion",
        "Support 3 mois",
      ],
      popular: false,
    },
    {
      icon: Star,
      name: "Pack Complet",
      description: "La solution tout-en-un pour votre communication",
      price: "À partir de 5 000f",
      features: [
        "Identité visuelle complète",
        "Site web avancé (10 pages)",
        "Vidéo de présentation (2min)",
        "Supports print (3 formats)",
        "Réseaux sociaux (templates)",
        "Support 6 mois",
      ],
      popular: true,
    },
    {
      icon: Zap,
      name: "Pack Premium",
      description: "L'excellence pour votre stratégie digitale",
      price: "À partir de 80 000f",
      features: [
        "Branding complet + guidelines",
        "Site e-commerce ou application",
        "Campagne vidéo (3 vidéos)",
        "Stratégie de contenu",
        "Formation équipe",
        "Support 12 mois",
      ],
      popular: false,
    },
  ]

  return (
    <section className="py-12 lg:py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Package className="w-4 h-4 mr-2" />
            Solutions complètes
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Nos packs tout-en-un
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Combinez plusieurs services pour une approche cohérente et des tarifs avantageux
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative group hover:shadow-xl transition-all duration-300 ${
                pkg.popular ? "border-primary/50 shadow-lg scale-105" : "border-border/50 hover:border-primary/20"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">Plus populaire</Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 ${
                    pkg.popular ? "bg-primary/20" : "bg-primary/10"
                  } group-hover:scale-110 transition-transform duration-300`}
                >
                  <pkg.icon className={`w-8 h-8 ${pkg.popular ? "text-primary" : "text-primary"}`} />
                </div>

                <h3 className="font-heading font-bold text-2xl text-foreground mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
                <div className="font-heading font-bold text-3xl text-primary">{pkg.price}</div>
              </CardHeader>

              <CardContent className="pt-4">
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm">
                      <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full ${pkg.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                  variant={pkg.popular ? "default" : "outline"}
                >
                  Choisir ce pack
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Besoin d'une solution sur-mesure ? Contactez-nous pour un devis personnalisé.
          </p>
          <Link href="/devis">
              <Button variant="outline" size="lg" className="group bg-transparent hover-lift rounded-full">
                <FileText className="mr-2 h-4 w-4" />
                 Demander un devis personnalisé
              </Button>
          </Link>    
        </div>
      </div>
    </section>
  )
}
