export function AboutHero() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Qui somme nous ?
          </div>

          
          <p className="text-xl text-muted-foreground sm:text-3xl lg:text-2xl mb-12 max-w-3xl mx-auto text-pretty">
           FVB est une agence digitale née de la passion pour la création visuelle et l’innovation.  
           Notre mission : accompagner les entreprises et les marques dans la construction d’une identité forte, moderne et percutante et dans la communication  
          </p>

          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>Nos valeurs
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Innovation et créativité</h3>
              
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Rigueur et professionnalisme</h3>
              
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg"></div>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Collaboration</h3>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
