import { useState } from 'react'
import { IconSearch, IconArrowRight, IconX, IconSettings, IconHistory } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Main } from '@/components/layout/main'

const searchSuggestions = [
  'IT-Projekte',
  'Software-Entwicklung', 
  'Infrastruktur',
  'Sicherheit',
  'Digitalisierung',
  'Cloud Migration',
  'KI-Projekte',
  'Mobile Apps'
]

const recentSearches = [
  { query: 'Digitalisierung öffentliche Verwaltung', time: 'vor 2 Stunden' },
  { query: 'Cloud Migration Projekte', time: 'gestern' },
  { query: 'Cybersecurity Ausschreibungen', time: 'vor 3 Tagen' },
  { query: 'KI-basierte Automatisierung', time: 'vor 1 Woche' }
]

export default function AISuche() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    
    setIsLoading(true)
    setHasSearched(true)
    
    // Simulate search
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  return (
    <Main className="flex flex-col min-h-screen">
      <div className={`flex flex-col items-center ${hasSearched ? 'justify-start pt-8' : 'justify-center'} min-h-[80vh]`}>
        <div className="w-full max-w-4xl px-4 relative">
          <div className="flex flex-col items-center mb-8">
            <h1 className={`font-bold transition-all duration-500 text-center ${hasSearched ? 'text-xl' : 'text-3xl md:text-4xl'} bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mb-2`}>
              AI Suche
            </h1>
            <p className="text-sm text-muted-foreground text-center">
              Intelligente Suche nach Ausschreibungen und Projekten
            </p>
          </div>

          <form onSubmit={handleSearch} className="relative group">
            <div className="relative">
              <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input
                type="search"
                placeholder="Beschreiben Sie, wonach Sie suchen..."
                className={`w-full pl-12 pr-32 h-14 text-base rounded-full shadow-sm hover:shadow-md focus-visible:shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-300 border ${hasSearched ? 'bg-background hover:bg-card' : 'bg-card hover:bg-background'}`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button 
                  type="button" 
                  size="icon" 
                  variant="ghost"
                  className="h-8 w-8 rounded-full hover:bg-muted transition-all duration-200"
                  title="KI-Einstellungen"
                >
                  <IconSettings className="h-4 w-4" />
                </Button>
                <Button 
                  type={isLoading ? "button" : "submit"} 
                  size="icon" 
                  className="h-10 w-10 rounded-full ml-1 shadow-sm hover:shadow-md transition-all duration-200" 
                  disabled={false}
                  variant={isLoading ? "destructive" : "default"}
                >
                  {isLoading ? (
                    <IconX className="h-4 w-4" />
                  ) : (
                    <IconArrowRight className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Google-style dropdown suggestions - only recent searches */}
            {showSuggestions && !hasSearched && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-background border rounded-2xl shadow-lg z-50 py-2">
                <div className="px-4 py-2 text-xs text-muted-foreground font-medium border-b">
                  Letzte Suchanfragen
                </div>
                {recentSearches.map((search, index) => (
                  <div 
                    key={index}
                    className="flex items-center px-4 py-3 hover:bg-muted cursor-pointer transition-colors duration-200"
                    onMouseDown={() => {
                      setSearchQuery(search.query)
                      setShowSuggestions(false)
                    }}
                  >
                    <IconHistory className="h-4 w-4 text-muted-foreground mr-3 shrink-0" />
                    <span className="text-sm flex-1 truncate">{search.query}</span>
                    <span className="text-xs text-muted-foreground ml-2">{search.time}</span>
                  </div>
                ))}
              </div>
            )}
          </form>

          {/* Recommended search suggestions - visible below search bar */}
          {!isLoading && !hasSearched && (
            <div className="mt-8 flex flex-col items-center">
              <p className="text-sm text-muted-foreground mb-4">Beliebte Suchbegriffe:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {searchSuggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="rounded-full transition-all duration-200 hover:shadow-md"
                    onClick={() => setSearchQuery(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="mt-8 p-6 bg-card border rounded-lg shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-primary rounded-full mr-2 animate-pulse"></div>
                  <span className="text-sm font-medium text-muted-foreground">KI analysiert Ihre Anfrage...</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setIsLoading(false)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <IconX className="h-4 w-4 mr-1" />
                  Abbrechen
                </Button>
              </div>
              <div className="space-y-2">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full animate-pulse" style={{ width: '60%' }}></div>
                </div>
                <p className="text-xs text-muted-foreground">Durchsuche Ausschreibungsdatenbank...</p>
              </div>
            </div>
          )}
        </div>

        {/* Search Results - show when searched */}
        {hasSearched && !isLoading && (
          <div className="w-full max-w-4xl px-4 mt-8">
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Suchergebnisse</h2>
            </div>
            
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <Card key={item} className="hover:shadow-md transition-shadow duration-200">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2 text-sm">Beispiel Ausschreibung {item}</h3>
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                    <div className="flex gap-1 flex-wrap">
                      <Badge variant="secondary" className="text-xs">IT</Badge>
                      <Badge variant="outline" className="text-xs">Öffentlich</Badge>
                      <Badge variant="outline" className="text-xs">Berlin</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </Main>
  )
}
