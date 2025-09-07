export function ContactHero() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
            Contactez-nous
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
            Prêt à donner vie à votre <span className="text-primary">projet créatif</span> ?
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty">
            Partagez-nous votre vision et découvrons ensemble comment notre expertise peut transformer vos idées en
            réalité. Réponse garantie sous 24h.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Réponse rapide</h3>
              <p className="text-muted-foreground text-sm">Nous vous recontactons sous 24h maximum</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Devis gratuit</h3>
              <p className="text-muted-foreground text-sm">Estimation personnalisée sans engagement</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Conseil expert</h3>
              <p className="text-muted-foreground text-sm">Accompagnement personnalisé à chaque étape</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
