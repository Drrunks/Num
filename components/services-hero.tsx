export function ServicesHero() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
            Nos services
          </div>

          <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
            Des solutions créatives pour tous vos <span className="text-primary">besoins numériques</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty">
            De la conception graphique au développement web, en passant par la création vidéo, notre équipe d'experts
            vous accompagne dans tous vos projets créatifs.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="font-heading font-bold text-2xl text-primary mb-1">4</div>
              <div className="text-sm text-muted-foreground">Services principaux</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-2xl text-primary mb-1">∞</div>
              <div className="text-sm text-muted-foreground">Possibilités créatives</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-2xl text-primary mb-1">360°</div>
              <div className="text-sm text-muted-foreground">Approche complète</div>
            </div>
            <div className="text-center">
              <div className="font-heading font-bold text-2xl text-primary mb-1">24h</div>
              <div className="text-sm text-muted-foreground">Délai de réponse</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
