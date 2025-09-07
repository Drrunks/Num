import { Navigation } from "@/components/navigation"
import { TestimonialsHero } from "@/components/testimonials-hero"
import { TestimonialsGrid } from "@/components/testimonials-grid"
import { Footer } from "@/components/footer"

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <TestimonialsHero />
      <TestimonialsGrid />
      <Footer />
    </div>
  )
}
