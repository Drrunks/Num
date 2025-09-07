import { Star, Quote } from "lucide-react"
import Link from "next/link"

const testimonials = [
  {
    id: 1,
    name: "Client X",
    role: "Entrepreneur",
    company: "Startup Tech",
    content:
      "Grâce à FVB, notre marque a enfin une identité visuelle professionnelle. Leur équipe est réactive et créative.",
    rating: 5,
    image: "/professional-entrepreneur.jpg",
  },
  {
    id: 2,
    name: "Marie Dubois",
    role: "Directrice Marketing",
    company: "E-commerce Plus",
    content:
      "Le site web développé par FVB a augmenté nos conversions de 40%. Un travail exceptionnel du début à la fin.",
    rating: 5,
    image: "/professional-woman-marketing.png",
  },
  {
    id: 3,
    name: "Thomas Martin",
    role: "Fondateur",
    company: "Restaurant Le Gourmet",
    content:
      "La vidéo promotionnelle créée par FVB nous a permis d'attirer une nouvelle clientèle. Résultat au-delà de nos attentes !",
    rating: 5,
    image: "/professional-restaurant-owner.png",
  },
  
]

export function TestimonialsGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6 bg-muted/30 rounded-2xl hover-lift">
            <div className="text-4xl font-heading font-bold text-primary mb-2">50+</div>
            <div className="text-muted-foreground">Clients satisfaits</div>
          </div>
          <div className="text-center p-6 bg-muted/30 rounded-2xl hover-lift">
            <div className="text-4xl font-heading font-bold text-primary mb-2">4.9/5</div>
            <div className="text-muted-foreground">Note moyenne</div>
          </div>
          <div className="text-center p-6 bg-muted/30 rounded-2xl hover-lift">
            <div className="text-4xl font-heading font-bold text-primary mb-2">100%</div>
            <div className="text-muted-foreground">Projets livrés</div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="bg-card border border-border rounded-2xl p-6 hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                <Quote className="h-8 w-8 text-primary mb-4" />
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Rejoignez nos clients satisfaits</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Prêt à transformer votre projet en succès ? Contactez-nous dès aujourd'hui pour discuter de vos besoins.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover-lift transition-all duration-300">
              <Link href="/devis">Demander un devis</Link>
            </button>
            <button className="border border-border text-foreground px-8 py-3 rounded-full font-semibold hover:bg-muted/50 transition-all duration-300">
              <Link href="/services">Voir nos services</Link>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
