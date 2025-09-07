import { Navigation } from "@/components/navigation"
import { ServiceDetail } from "@/components/service-detail"
import { Footer } from "@/components/footer"
import { notFound } from "next/navigation"

const services = {
  "design-graphique": {
    title: "Design Graphique",
    subtitle: "Créativité visuelle qui marque les esprits",
    description:
      "Nous créons des identités visuelles uniques qui reflètent parfaitement votre marque et captivent votre audience.",
    image: "/creative-graphic-design-workspace.jpg",
    features: [
      "Création de logos et identités visuelles",
      "Charte graphique complète",
      "Supports de communication (flyers, brochures, affiches)",
      "Design pour réseaux sociaux",
      "Packaging et étiquetage",
      "Illustrations personnalisées",
    ],
    process: [
      {
        step: "1",
        title: "Brief créatif",
        description: "Analyse de vos besoins et définition de l'univers graphique",
      },
      {
        step: "2",
        title: "Concepts",
        description: "Création de plusieurs propositions créatives",
      },
      {
        step: "3",
        title: "Développement",
        description: "Affinement du concept choisi et déclinaisons",
      },
      {
        step: "4",
        title: "Finalisation",
        description: "Livraison des fichiers sources et guide d'utilisation",
      },
    ],
    pricing: {
      starter: {
        name: "Starter",
        price: "499€",
        features: ["Logo + 2 variantes", "Charte couleurs", "Fichiers HD", "3 révisions"],
      },
      pro: {
        name: "Pro",
        price: "899€",
        features: ["Logo complet", "Charte graphique", "Carte de visite", "Papeterie", "5 révisions"],
      },
      premium: {
        name: "Premium",
        price: "1499€",
        features: [
          "Identité complète",
          "Supports print",
          "Templates réseaux sociaux",
          "Guide de marque",
          "Révisions illimitées",
        ],
      },
    },
  },
  "montage-video": {
    title: "Montage Vidéo",
    subtitle: "Donnez vie à vos histoires",
    description:
      "Du concept à la diffusion, nous créons des vidéos percutantes qui engagent votre audience et renforcent votre message.",
    image: "/professional-video-editing-studio.jpg",
    features: [
      "Montage et post-production vidéo",
      "Motion design et animations",
      "Étalonnage colorimétrique professionnel",
      "Habillage graphique et titrage",
      "Mixage audio et sound design",
      "Optimisation multi-formats (web, TV, mobile)",
    ],
    process: [
      {
        step: "1",
        title: "Pré-production",
        description: "Analyse du brief et préparation du projet",
      },
      {
        step: "2",
        title: "Montage",
        description: "Assemblage et structuration du contenu",
      },
      {
        step: "3",
        title: "Post-production",
        description: "Effets, étalonnage et habillage graphique",
      },
      {
        step: "4",
        title: "Finalisation",
        description: "Exports optimisés pour tous vos canaux de diffusion",
      },
    ],
    pricing: {
      starter: {
        name: "Clip Court",
        price: "299€",
        features: ["Vidéo jusqu'à 1min", "Montage simple", "Musique libre de droits", "2 révisions"],
      },
      pro: {
        name: "Vidéo Pro",
        price: "699€",
        features: ["Vidéo jusqu'à 3min", "Motion design", "Étalonnage", "Mixage audio", "4 révisions"],
      },
      premium: {
        name: "Production Complète",
        price: "1299€",
        features: [
          "Vidéo longue durée",
          "Effets avancés",
          "Habillage sur-mesure",
          "Sound design",
          "Révisions illimitées",
        ],
      },
    },
  },
  "developpement-web": {
    title: "Développement Web",
    subtitle: "Sites web performants et sur-mesure",
    description:
      "Nous développons des sites web modernes, rapides et optimisés qui convertissent vos visiteurs en clients.",
    image: "/modern-web-dev-workspace.png",
    features: [
      "Sites vitrine et e-commerce",
      "Applications web sur-mesure",
      "Design responsive et mobile-first",
      "Optimisation SEO avancée",
      "Intégrations API et CMS",
      "Maintenance et support technique",
    ],
    process: [
      {
        step: "1",
        title: "Analyse",
        description: "Étude de vos besoins et définition technique",
      },
      {
        step: "2",
        title: "Design UX/UI",
        description: "Création de maquettes et prototypes interactifs",
      },
      {
        step: "3",
        title: "Développement",
        description: "Codage avec les dernières technologies",
      },
      {
        step: "4",
        title: "Mise en ligne",
        description: "Tests, optimisations et déploiement sécurisé",
      },
    ],
    pricing: {
      starter: {
        name: "Site Vitrine",
        price: "899€",
        features: ["5 pages max", "Design responsive", "Formulaire contact", "SEO de base"],
      },
      pro: {
        name: "Site Business",
        price: "1899€",
        features: ["10 pages max", "CMS intégré", "Optimisation SEO", "Analytics", "Support 3 mois"],
      },
      premium: {
        name: "E-commerce",
        price: "2999€",
        features: ["Boutique complète", "Paiement sécurisé", "Gestion stocks", "Dashboard admin", "Support 6 mois"],
      },
    },
  },
}

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({
    slug: slug,
  }))
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services[params.slug as keyof typeof services]

  if (!service) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <ServiceDetail service={service} />
      </div>
      <Footer />
    </main>
  )
}
