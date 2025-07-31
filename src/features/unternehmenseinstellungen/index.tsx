import { useState } from 'react'
import { 
  IconBuilding, 
  IconMap, 
  IconPhone, 
  IconMail, 
  IconCertificate, 
  IconUsers, 
  IconTruck, 
  IconSettings,
  IconDeviceFloppy,
  IconUpload,
  IconCheck
} from '@tabler/icons-react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { toast } from 'sonner'

export default function Unternehmenseinstellungen() {
  const [isSaving, setIsSaving] = useState(false)
  const [companyData, setCompanyData] = useState({
    // Grunddaten
    name: 'Musterbau GmbH',
    legalForm: 'GmbH',
    foundedYear: '2015',
    employees: '25-50',
    website: 'https://musterbau.de',
    
    // Kontaktdaten
    street: 'Bahnhofstraße 123',
    postalCode: '12345',
    city: 'Berlin',
    country: 'Deutschland',
    phone: '+49 30 12345678',
    fax: '+49 30 12345679',
    email: 'info@musterbau.de',
    
    // Fachbereiche
    specializations: ['Hochbau', 'Tiefbau', 'Sanierung'],
    certifications: ['ISO 9001', 'ISO 14001', 'SCC'],
    
    // Kapazitäten
    annualRevenue: '5-10M',
    projectTypes: ['Öffentliche Bauten', 'Gewerbebau', 'Wohnungsbau'],
    geographicScope: 'Regional (Berlin/Brandenburg)',
    
    // Zusatzinformationen
    description: 'Traditionsreiches Bauunternehmen mit Fokus auf nachhaltige und innovative Bauprojekte.',
    
    // Präferenzen
    notifications: {
      newTenders: true,
      deadlineReminders: true,
      matchingProjects: true,
      marketingEmails: false
    }
  })

  const handleSave = async () => {
    setIsSaving(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast.success('Unternehmenseinstellungen erfolgreich gespeichert!')
    setIsSaving(false)
  }

  const updateField = (field: string, value: any) => {
    setCompanyData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const updateNestedField = (parent: keyof typeof companyData, field: string, value: any) => {
    setCompanyData(prev => ({
      ...prev,
      [parent]: {
        ...(prev[parent] as any),
        [field]: value
      }
    }))
  }

  return (
    <>
      <Header>
        <Search />
        <div className='ml-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-wrap items-center justify-between space-y-2 gap-x-4'>
          <div className='flex items-center space-x-3'>
            <div className='rounded-lg bg-primary/10 p-2'>
              <IconBuilding className='h-6 w-6 text-primary' />
            </div>
            <div>
              <h2 className='text-2xl font-bold tracking-tight'>Unternehmenseinstellungen</h2>
              <p className='text-muted-foreground'>
                Verwalten Sie Ihre Unternehmensdaten und Präferenzen für optimale Ausschreibungssuche
              </p>
            </div>
          </div>
          <Button onClick={handleSave} disabled={isSaving} className='min-w-32'>
            {isSaving ? (
              <>
                <div className='mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent' />
                Speichern...
              </>
            ) : (
              <>
                <IconDeviceFloppy className='mr-2 h-4 w-4' />
                Speichern
              </>
            )}
          </Button>
        </div>

        <Tabs defaultValue='company' className='space-y-6'>
          <TabsList className='grid w-full grid-cols-5 lg:w-[600px]'>
            <TabsTrigger value='company' className='flex items-center gap-2'>
              <IconBuilding className='h-4 w-4' />
              <span className='hidden sm:inline'>Unternehmen</span>
            </TabsTrigger>
            <TabsTrigger value='contact' className='flex items-center gap-2'>
              <IconMap className='h-4 w-4' />
              <span className='hidden sm:inline'>Kontakt</span>
            </TabsTrigger>
            <TabsTrigger value='capabilities' className='flex items-center gap-2'>
              <IconCertificate className='h-4 w-4' />
              <span className='hidden sm:inline'>Fähigkeiten</span>
            </TabsTrigger>
            <TabsTrigger value='preferences' className='flex items-center gap-2'>
              <IconSettings className='h-4 w-4' />
              <span className='hidden sm:inline'>Präferenzen</span>
            </TabsTrigger>
            <TabsTrigger value='documents' className='flex items-center gap-2'>
              <IconUpload className='h-4 w-4' />
              <span className='hidden sm:inline'>Dokumente</span>
            </TabsTrigger>
          </TabsList>

          {/* Unternehmensdaten */}
          <TabsContent value='company' className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <IconBuilding className='h-5 w-5' />
                  Grunddaten
                </CardTitle>
                <CardDescription>
                  Grundlegende Informationen über Ihr Bauunternehmen
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <div className='space-y-2'>
                    <Label htmlFor='companyName'>Firmenname *</Label>
                    <Input 
                      id='companyName'
                      value={companyData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder='z.B. Musterbau GmbH'
                    />
                  </div>
                  
                  <div className='space-y-2'>
                    <Label htmlFor='legalForm'>Rechtsform *</Label>
                    <Select value={companyData.legalForm} onValueChange={(value) => updateField('legalForm', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='GmbH'>GmbH</SelectItem>
                        <SelectItem value='AG'>AG</SelectItem>
                        <SelectItem value='KG'>KG</SelectItem>
                        <SelectItem value='OHG'>OHG</SelectItem>
                        <SelectItem value='GbR'>GbR</SelectItem>
                        <SelectItem value='Einzelunternehmen'>Einzelunternehmen</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='foundedYear'>Gründungsjahr</Label>
                    <Input 
                      id='foundedYear'
                      value={companyData.foundedYear}
                      onChange={(e) => updateField('foundedYear', e.target.value)}
                      placeholder='z.B. 2015'
                      type='number'
                      min='1900'
                      max='2024'
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='employees'>Mitarbeiteranzahl</Label>
                    <Select value={companyData.employees} onValueChange={(value) => updateField('employees', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='1-5'>1-5 Mitarbeiter</SelectItem>
                        <SelectItem value='6-10'>6-10 Mitarbeiter</SelectItem>
                        <SelectItem value='11-25'>11-25 Mitarbeiter</SelectItem>
                        <SelectItem value='25-50'>25-50 Mitarbeiter</SelectItem>
                        <SelectItem value='51-100'>51-100 Mitarbeiter</SelectItem>
                        <SelectItem value='100+'>100+ Mitarbeiter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='website'>Website</Label>
                    <Input 
                      id='website'
                      value={companyData.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      placeholder='https://ihre-website.de'
                      type='url'
                    />
                  </div>

                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='description'>Unternehmensbeschreibung</Label>
                    <Textarea 
                      id='description'
                      value={companyData.description}
                      onChange={(e) => updateField('description', e.target.value)}
                      placeholder='Kurze Beschreibung Ihres Unternehmens, Schwerpunkte und Besonderheiten...'
                      rows={4}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kontaktdaten */}
          <TabsContent value='contact' className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <IconMap className='h-5 w-5' />
                  Adresse & Kontakt
                </CardTitle>
                <CardDescription>
                  Kontaktinformationen für Ausschreibungen und Kommunikation
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='street'>Straße & Hausnummer *</Label>
                    <Input 
                      id='street'
                      value={companyData.street}
                      onChange={(e) => updateField('street', e.target.value)}
                      placeholder='z.B. Bahnhofstraße 123'
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='postalCode'>PLZ *</Label>
                    <Input 
                      id='postalCode'
                      value={companyData.postalCode}
                      onChange={(e) => updateField('postalCode', e.target.value)}
                      placeholder='12345'
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='city'>Stadt *</Label>
                    <Input 
                      id='city'
                      value={companyData.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder='z.B. Berlin'
                    />
                  </div>

                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='country'>Land</Label>
                    <Select value={companyData.country} onValueChange={(value) => updateField('country', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Deutschland'>Deutschland</SelectItem>
                        <SelectItem value='Österreich'>Österreich</SelectItem>
                        <SelectItem value='Schweiz'>Schweiz</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  <div className='space-y-2'>
                    <Label htmlFor='phone' className='flex items-center gap-2'>
                      <IconPhone className='h-4 w-4' />
                      Telefon *
                    </Label>
                    <Input 
                      id='phone'
                      value={companyData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder='+49 30 12345678'
                      type='tel'
                    />
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='fax'>Fax</Label>
                    <Input 
                      id='fax'
                      value={companyData.fax}
                      onChange={(e) => updateField('fax', e.target.value)}
                      placeholder='+49 30 12345679'
                      type='tel'
                    />
                  </div>

                  <div className='space-y-2 md:col-span-2'>
                    <Label htmlFor='email' className='flex items-center gap-2'>
                      <IconMail className='h-4 w-4' />
                      E-Mail *
                    </Label>
                    <Input 
                      id='email'
                      value={companyData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder='info@ihre-firma.de'
                      type='email'
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fähigkeiten & Zertifizierungen */}
          <TabsContent value='capabilities' className='space-y-6'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
              <Card>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <IconTruck className='h-5 w-5' />
                    Fachbereiche
                  </CardTitle>
                  <CardDescription>
                    Ihre Kernkompetenzen im Bauwesen
                  </CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div className='space-y-2'>
                    <Label>Spezialisierungen</Label>
                    <div className='flex flex-wrap gap-2'>
                      {['Hochbau', 'Tiefbau', 'Sanierung', 'Rohbau', 'Ausbau', 'Abbruch', 'Straßenbau', 'Brückenbau'].map(spec => (
                        <Badge 
                          key={spec}
                          variant={companyData.specializations.includes(spec) ? 'default' : 'outline'}
                          className='cursor-pointer transition-colors'
                          onClick={() => {
                            const newSpecs = companyData.specializations.includes(spec)
                              ? companyData.specializations.filter(s => s !== spec)
                              : [...companyData.specializations, spec]
                            updateField('specializations', newSpecs)
                          }}
                        >
                          {companyData.specializations.includes(spec) && <IconCheck className='mr-1 h-3 w-3' />}
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <Label>Projektarten</Label>
                    <div className='flex flex-wrap gap-2'>
                      {['Öffentliche Bauten', 'Gewerbebau', 'Wohnungsbau', 'Industriebau', 'Infrastruktur', 'Denkmalschutz'].map(type => (
                        <Badge 
                          key={type}
                          variant={companyData.projectTypes.includes(type) ? 'default' : 'outline'}
                          className='cursor-pointer transition-colors'
                          onClick={() => {
                            const newTypes = companyData.projectTypes.includes(type)
                              ? companyData.projectTypes.filter(t => t !== type)
                              : [...companyData.projectTypes, type]
                            updateField('projectTypes', newTypes)
                          }}
                        >
                          {companyData.projectTypes.includes(type) && <IconCheck className='mr-1 h-3 w-3' />}
                          {type}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='geographicScope'>Geografischer Bereich</Label>
                    <Select value={companyData.geographicScope} onValueChange={(value) => updateField('geographicScope', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Lokal (Stadtgebiet)'>Lokal (Stadtgebiet)</SelectItem>
                        <SelectItem value='Regional (Berlin/Brandenburg)'>Regional (Berlin/Brandenburg)</SelectItem>
                        <SelectItem value='Bundesweit'>Bundesweit</SelectItem>
                        <SelectItem value='DACH-Region'>DACH-Region</SelectItem>
                        <SelectItem value='International'>International</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className='space-y-2'>
                    <Label htmlFor='annualRevenue'>Jahresumsatz</Label>
                    <Select value={companyData.annualRevenue} onValueChange={(value) => updateField('annualRevenue', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='weniger als 1M'>weniger als 1M €</SelectItem>
                        <SelectItem value='1-5M'>1-5M €</SelectItem>
                        <SelectItem value='5-10M'>5-10M €</SelectItem>
                        <SelectItem value='10-50M'>10-50M €</SelectItem>
                        <SelectItem value='50M+'>50M+ €</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className='flex items-center gap-2'>
                    <IconCertificate className='h-5 w-5' />
                    Zertifizierungen
                  </CardTitle>
                  <CardDescription>
                    Ihre Qualifikationen und Zertifikate
                  </CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                  <div className='space-y-2'>
                    <Label>Vorhandene Zertifizierungen</Label>
                    <div className='flex flex-wrap gap-2'>
                      {['ISO 9001', 'ISO 14001', 'SCC', 'OHSAS 18001', 'DGNB', 'BNB', 'LEED', 'BREEAM'].map(cert => (
                        <Badge 
                          key={cert}
                          variant={companyData.certifications.includes(cert) ? 'default' : 'outline'}
                          className='cursor-pointer transition-colors'
                          onClick={() => {
                            const newCerts = companyData.certifications.includes(cert)
                              ? companyData.certifications.filter(c => c !== cert)
                              : [...companyData.certifications, cert]
                            updateField('certifications', newCerts)
                          }}
                        >
                          {companyData.certifications.includes(cert) && <IconCheck className='mr-1 h-3 w-3' />}
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className='p-4 bg-muted/50 rounded-lg'>
                    <h4 className='font-medium mb-2 flex items-center gap-2'>
                      <IconUsers className='h-4 w-4' />
                      Qualifikationen
                    </h4>
                    <ul className='text-sm text-muted-foreground space-y-1'>
                      <li>• Meisterbetrieb im Bauhandwerk</li>
                      <li>• Präqualifizierung für öffentliche Aufträge</li>
                      <li>• Fachkunde für Arbeitsschutz</li>
                      <li>• Sachkundenachweis Abbrucharbeiten</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Präferenzen */}
          <TabsContent value='preferences' className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <IconSettings className='h-5 w-5' />
                  Benachrichtigungen & Präferenzen
                </CardTitle>
                <CardDescription>
                  Steuern Sie, wie und wann Sie über relevante Ausschreibungen informiert werden
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='space-y-4'>
                  <div className='flex items-center justify-between'>
                    <div className='space-y-0.5'>
                      <Label>Neue Ausschreibungen</Label>
                      <p className='text-sm text-muted-foreground'>
                        Sofortige Benachrichtigung bei passenden Ausschreibungen
                      </p>
                    </div>
                    <Switch
                      checked={companyData.notifications.newTenders}
                      onCheckedChange={(checked) => updateNestedField('notifications', 'newTenders', checked)}
                    />
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='space-y-0.5'>
                      <Label>Abgabefristen-Erinnerungen</Label>
                      <p className='text-sm text-muted-foreground'>
                        Erinnerungen vor Ablauf von Bewerbungsfristen
                      </p>
                    </div>
                    <Switch
                      checked={companyData.notifications.deadlineReminders}
                      onCheckedChange={(checked) => updateNestedField('notifications', 'deadlineReminders', checked)}
                    />
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='space-y-0.5'>
                      <Label>Matching-Projekte</Label>
                      <p className='text-sm text-muted-foreground'>
                        Wöchentliche Zusammenfassung passender Projekte
                      </p>
                    </div>
                    <Switch
                      checked={companyData.notifications.matchingProjects}
                      onCheckedChange={(checked) => updateNestedField('notifications', 'matchingProjects', checked)}
                    />
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='space-y-0.5'>
                      <Label>Marketing-E-Mails</Label>
                      <p className='text-sm text-muted-foreground'>
                        Newsletter und Produktupdates
                      </p>
                    </div>
                    <Switch
                      checked={companyData.notifications.marketingEmails}
                      onCheckedChange={(checked) => updateNestedField('notifications', 'marketingEmails', checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div className='p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800'>
                  <h4 className='font-medium mb-2 text-blue-900 dark:text-blue-100'>
                    KI-basierte Empfehlungen
                  </h4>
                  <p className='text-sm text-blue-700 dark:text-blue-300 mb-3'>
                    Unsere KI analysiert Ihre Unternehmensdaten und schlägt passende Ausschreibungen vor.
                  </p>
                  <Button variant='outline' size='sm' className='text-blue-700 border-blue-300 hover:bg-blue-100 dark:text-blue-300 dark:border-blue-700 dark:hover:bg-blue-900'>
                    Empfehlungen anpassen
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Dokumente */}
          <TabsContent value='documents' className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <IconUpload className='h-5 w-5' />
                  Unternehmensdokumente
                </CardTitle>
                <CardDescription>
                  Laden Sie wichtige Dokumente für Bewerbungen hoch
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                  {[
                    { title: 'Handelsregisterauszug', desc: 'Aktueller Auszug (max. 3 Monate alt)', status: 'uploaded' },
                    { title: 'Gewerbeanmeldung', desc: 'Aktuelle Gewerbeanmeldung', status: 'uploaded' },
                    { title: 'Versicherungsnachweis', desc: 'Betriebshaftpflicht & weitere', status: 'missing' },
                    { title: 'Referenzliste', desc: 'Bisherige Projekte und Kunden', status: 'uploaded' },
                    { title: 'Zertifikate', desc: 'ISO, SCC und weitere Zertifikate', status: 'uploaded' },
                    { title: 'Präqualifikation', desc: 'Nachweis für öffentliche Aufträge', status: 'missing' }
                  ].map((doc, index) => (
                    <Card key={index} className={`relative ${doc.status === 'missing' ? 'border-orange-200 bg-orange-50/50 dark:border-orange-800 dark:bg-orange-950/20' : 'border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/20'}`}>
                      <CardContent className='p-4'>
                        <div className='flex items-start justify-between'>
                          <div className='space-y-1'>
                            <h4 className='font-medium text-sm'>{doc.title}</h4>
                            <p className='text-xs text-muted-foreground'>{doc.desc}</p>
                            {doc.status === 'uploaded' && (
                              <Badge variant='secondary' className='text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'>
                                <IconCheck className='mr-1 h-3 w-3' />
                                Hochgeladen
                              </Badge>
                            )}
                            {doc.status === 'missing' && (
                              <Badge variant='secondary' className='text-xs bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100'>
                                Fehlt
                              </Badge>
                            )}
                          </div>
                          <Button variant='outline' size='sm'>
                            {doc.status === 'uploaded' ? 'Ersetzen' : 'Hochladen'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className='border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center'>
                  <IconUpload className='mx-auto h-12 w-12 text-muted-foreground mb-4' />
                  <h3 className='font-medium mb-2'>Dokumente hochladen</h3>
                  <p className='text-sm text-muted-foreground mb-4'>
                    Ziehen Sie Dateien hier hin oder klicken Sie zum Auswählen
                  </p>
                  <Button variant='outline'>
                    Dateien auswählen
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}
