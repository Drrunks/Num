import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Twitter, Mail } from "lucide-react"

export function TeamGrid() {
  const teamMembers = [
    {
      name: "Romaric",
      role: "Graphiste",
      bio: "Diplômée des Beaux-Arts, Romaric transforme les idées en identités visuelles marquantes. Avec 8 ans d'expérience, il maîtrise l'art de créer des designs qui racontent une histoire.",
      image: "/professional-woman-graphic-designer-with-creative-.png",
      specialties: ["Identité visuelle", "Branding", "Print design"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "sophie@agence.com",
      },
    },
    {
      name: "Bienvenu",
      role: "Créateur Visuel ",
      bio: "Passionné par l'art numérique, Bienvenu donne vie aux concepts les plus audacieux. Son expertise en motion design et illustration digitale apporte une dimension unique à chaque projet.",
      image: "/creative-male-designer-working-on-digital-illustra.png",
      specialties: ["Motion design", "Illustration", "Animations"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "lucas@agence.com",
      },
    },
    {
      name: "Charbel",
      role: "Monteur Vidéo",
      bio: "Formée en audiovisuel, Charbel excelle dans l'art du storytelling vidéo. Il transforme vos messages en contenus captivants qui engagent et convertissent votre audience.",
      image: "/professional-woman-video-editor-in-modern-studio.png",
      specialties: ["Montage vidéo", "Storytelling", "Post-production"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "emma@agence.com",
      },
    },
    {
      name: "Yann",
      role: "Développeur Web ",
      bio: "Expert en technologies modernes, Yann conçoit des applications web performantes et évolutives. Son approche technique rigoureuse garantit des solutions robustes et innovantes.",
      image: "/professional-male-web-developer-coding-on-multiple.png",
      specialties: ["React/Next.js", "Node.js", "Architecture"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "thomas@agence.com",
      },
    },
    {
      name: "Sergio",
      role: "Développeuse web",
      bio: "Spécialisée en expérience utilisateur, Sergio crée des interfaces intuitives et accessibles. Il veille à ce que chaque interaction soit fluide et mémorable pour vos utilisateurs.",
      image: "/professional-woman-frontend-developer-working-on-u.png",
      specialties: ["UX/UI Design", "Frontend", "Accessibilité"],
      social: {
        linkedin: "#",
        twitter: "#",
        email: "camille@agence.com",
      },
    },
  ]

  return (
    <section className="py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Les visages de votre réussite
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les experts qui mettront leur talent au service de vos ambitions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/20 overflow-hidden hover-lift animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-48 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6">
                  <div className="mb-3 sm:mb-4">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium text-sm">{member.role}</p>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-3 sm:mb-4">{member.bio}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {member.specialties.map((specialty, specialtyIndex) => (
                      <Badge key={specialtyIndex} variant="secondary" className="text-xs bg-primary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex space-x-2 sm:space-x-3">
                    <a
                      href={member.social.linkedin}
                      className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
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
