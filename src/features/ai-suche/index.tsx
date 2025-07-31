export default function AISuche() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">AI Suche</h1>
      </div>
      
      <div className="flex flex-col gap-6">
        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-4">Intelligente Suche</h2>
          <p className="text-muted-foreground mb-4">
            Nutzen Sie unsere KI-gestützte Suche, um relevante Ausschreibungen und Inhalte zu finden.
          </p>
          
          <div className="flex flex-col gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Beschreiben Sie, wonach Sie suchen..."
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-primary px-4 py-1 text-sm text-primary-foreground hover:bg-primary/90">
                Suchen
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Vorschläge:</span>
              <button className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-secondary/80">
                IT-Projekte
              </button>
              <button className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-secondary/80">
                Software-Entwicklung
              </button>
              <button className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-secondary/80">
                Infrastruktur
              </button>
              <button className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground hover:bg-secondary/80">
                Sicherheit
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">Semantische Suche</h3>
            <p className="text-sm text-muted-foreground">
              Finden Sie Inhalte basierend auf Bedeutung und Kontext, nicht nur Stichwörtern.
            </p>
          </div>
          
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">Intelligente Filter</h3>
            <p className="text-sm text-muted-foreground">
              Automatische Kategorisierung und Filterung basierend auf Ihren Suchkriterien.
            </p>
          </div>
          
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">Personalisierte Ergebnisse</h3>
            <p className="text-sm text-muted-foreground">
              Ergebnisse werden basierend auf Ihren Präferenzen und vorherigen Suchen angepasst.
            </p>
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <h2 className="text-xl font-semibold mb-4">Letzte Suchanfragen</h2>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
              <span className="text-sm">"Digitalisierung öffentliche Verwaltung"</span>
              <span className="text-xs text-muted-foreground">vor 2 Stunden</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
              <span className="text-sm">"Cloud Migration Projekte"</span>
              <span className="text-xs text-muted-foreground">gestern</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
              <span className="text-sm">"Cybersecurity Ausschreibungen"</span>
              <span className="text-xs text-muted-foreground">vor 3 Tagen</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
