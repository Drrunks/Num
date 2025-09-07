import { Navigation } from "@/components/navigation"
import { ServicesHero } from "@/components/services-hero"
import { ServicesGrid } from "@/components/services-grid"
import { ServicePackages } from "@/components/service-packages"
import { ProcessSection } from "@/components/process-section"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ServicesHero />
      <ServicesGrid />
      <ProcessSection />
      <Footer />
    </main>
  )
}
