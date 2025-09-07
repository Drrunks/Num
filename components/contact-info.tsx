import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Clock, Linkedin, Twitter, Instagram, Facebook } from "lucide-react"

export function ContactInfo() {
  const contactDetails = [
    {
      icon: MapPin,
      title: "Adresse",
      content: "Cotonou",
    },
    {
      icon: Phone,
      title: "Téléphone",
      content: "01 91 26 37 68",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@agence-creative.bj",
    },
  
  ]

  

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-4">Nos coordonnées</h2>
          <p className="text-muted-foreground">
            Plusieurs moyens de nous joindre pour discuter de votre projet en toute simplicité.
          </p>
        </div>

        <div className="space-y-6 mb-12">
          {contactDetails.map((detail, index) => (
            <Card key={index} className="border-border/50 hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <detail.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{detail.title}</h3>
                    <p className="text-muted-foreground whitespace-pre-line">{detail.content}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        
      </div>
    </section>
  )
}
