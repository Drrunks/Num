import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, ArrowRight, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface ServiceDetailProps {
  service: {
    title: string
    subtitle: string
    description: string
    image: string
    features: string[]
    process: Array<{
      step: string
      title: string
      description: string
    }>
    pricing: {
      starter: {
        name: string
        price: string
        features: string[]
      }
      pro: {
        name: string
        price: string
        features: string[]
      }
      premium: {
        name: string
        price: string
        features: string[]
      }
    }
  }
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 font-display">{service.title}</h1>
              <p className="text-xl mb-6 text-blue-100">{service.subtitle}</p>
              <p className="text-lg mb-8 text-blue-50">{service.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/devis">
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-3 text-lg">
                    Demander un devis
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-blue-600 rounded-full px-8 py-3 text-lg bg-transparent"
                  >
                    Nous contacter
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src={service.image || "/placeholder.svg"}
                alt={service.title}
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-display">Ce que nous proposons</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <Card key={index} className="border-l-4 border-l-orange-500">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-display">Notre processus de travail</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < service.process.length - 1 && (
                  <ArrowRight className="w-6 h-6 text-orange-500 mx-auto mt-6 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-display">Nos formules</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(service.pricing).map(([key, plan], index) => (
              <Card key={key} className={`relative ${index === 1 ? "border-orange-500 border-2 scale-105" : ""}`}>
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      Populaire
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-orange-500">{plan.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/devis">
                    <Button
                      className={`w-full rounded-full ${index === 1 ? "bg-orange-500 hover:bg-orange-600" : "bg-gray-900 hover:bg-gray-800"} text-white`}
                    >
                      Choisir cette formule
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 font-display">Prêt à démarrer votre projet ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et recevoir un devis personnalisé.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis">
              <Button className="bg-white text-orange-500 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-semibold">
                Demander un devis gratuit
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-500 rounded-full px-8 py-3 text-lg bg-transparent"
              >
                Planifier un appel
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
