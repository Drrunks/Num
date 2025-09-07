import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { MapPin, Phone, Mail, Linkedin, Twitter, Instagram, Facebook, ArrowRight } from "lucide-react"

export function Footer() {
  const services = [
    { name: "Graphisme", href: "/services" },
    { name: "Création visuelle", href: "/services" },
    { name: "Montage vidéo", href: "/services" },
    { name: "Développement web", href: "/services" },
  ]

  const company = [
    { name: "À propos", href: "/about" },
    { name: "Équipe", href: "/team" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ]

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-10 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">A</span>
                </div>
                <span className="font-heading font-bold text-xl text-white">FVB</span>
              </Link>
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-gray-300">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">Cotonou</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">01 91 26 37 68</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-300">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">contact@agence-creative.bj</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3
                className="font-heading font-semibold text-lg mb-4 footer-heading-contrast"
                style={{ color: "#ffffff !important", backgroundColor: "transparent !important" }}
              >
                Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link href={service.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3
                className="font-heading font-semibold text-lg mb-4 footer-heading-contrast"
                style={{ color: "#ffffff !important", backgroundColor: "transparent !important" }}
              >
                Entreprise
              </h3>
              <ul className="space-y-3">
                {company.map((item, index) => (
                  <li key={index}>
                    <Link href={item.href} className="text-gray-300 hover:text-white transition-colors text-sm">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>


        {/* Bottom Footer */}
        <div className="py-2">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">© 2024 Agence Créative. Tous droits réservés.</div>

            <div className="flex space-x-6 text-sm">
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                Mentions légales
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                CGV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
