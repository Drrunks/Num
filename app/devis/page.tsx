import { Navigation } from "@/components/navigation"
import { QuoteForm } from "@/components/quote-form"
import { Footer } from "@/components/footer"

export default function DevisPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <QuoteForm />
      </div>
      <Footer />
    </main>
  )
}
