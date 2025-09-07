import { Navigation } from "@/components/navigation"
import { AboutHero } from "@/components/about-hero"
import { VisionMissionValues } from "@/components/vision-mission-values"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <VisionMissionValues />
      <WhyChooseUs />
      <Footer />
    </main>
  )
}
