import { useState } from 'react'
import {
  IconBuilding,
  IconFileText,
  IconShield,
  IconCertificate,
  IconTool,
  IconCalendar,
  IconId,
  IconCheck,
  IconAlertCircle,
  IconEdit,
  IconDeviceFloppy,
  IconX
} from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'

// Mock data for the company
const initialCompanyData = {
  // Grundinformationen
  companyName: 'Muster Bau GmbH',
  legalForm: 'GmbH',
  registrationNumber: 'HRB 12345',
  taxNumber: 'DE123456789',
  vatNumber: 'DE987654321',
  foundingDate: '2010-03-15',
  
  // Kontaktdaten
  address: {
    street: 'Musterstraße 123',
    city: 'Berlin',
    postalCode: '10115',
    country: 'Deutschland'
  },
  contact: {
    phone: '+49 30 12345678',
    fax: '+49 30 12345679',
    email: 'info@musterbau.de',
    website: 'www.musterbau.de'
  },
  
  // Geschäftsführung
  management: [
    { name: 'Max Mustermann', position: 'Geschäftsführer', email: 'max@musterbau.de' },
    { name: 'Anna Schmidt', position: 'Prokuristin', email: 'anna@musterbau.de' }
  ],
  
  // Unternehmensprofil
  profile: {
    description: 'Führendes Bauunternehmen mit über 10 Jahren Erfahrung im Hoch- und Tiefbau.',
    employeeCount: '50-100',
    annualRevenue: '5-10 Mio. €',
    mainServices: ['Hochbau', 'Tiefbau', 'Sanierung', 'Projektmanagement'],
    specializations: ['Nachhaltiges Bauen', 'BIM-Planung', 'Energieeffiziente Gebäude']
  },
  
  // Zertifizierungen
  certifications: [
    { name: 'ISO 9001:2015', validUntil: '2025-12-31', status: 'active' },
    { name: 'ISO 14001:2015', validUntil: '2025-06-30', status: 'active' },
    { name: 'OHSAS 18001', validUntil: '2024-12-31', status: 'expiring' },
    { name: 'VOB/B Zertifizierung', validUntil: '2026-03-15', status: 'active' }
  ],
  
  // Finanzinformationen
  financial: {
    bankName: 'Deutsche Bank AG',
    iban: 'DE89 3704 0044 0532 0130 00',
    bic: 'COBADEFFXXX',
    creditRating: 'A',
    bondingCapacity: '2.000.000 €'
  },
  
  // Präqualifikation
  prequalification: {
    status: 'Aktiv',
    validUntil: '2025-08-31',
    registries: ['VgV-Register', 'VOB-Register', 'EU-Register']
  }
}

export default function Unternehmen() {
  const [companyData, setCompanyData] = useState(initialCompanyData)
  const [editMode, setEditMode] = useState(false)
  const [unsavedChanges, setUnsavedChanges] = useState(false)

  const toggleEditMode = () => {
    setEditMode(prev => !prev)
  }

  const handleSave = () => {
    setEditMode(false)
    setUnsavedChanges(false)
    // Here you would save to backend
  }

  const getCertificationStatus = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-100 text-green-800"><IconCheck className="w-3 h-3 mr-1" />Aktiv</Badge>
      case 'expiring':
        return <Badge variant="destructive" className="bg-yellow-100 text-yellow-800"><IconAlertCircle className="w-3 h-3 mr-1" />Läuft ab</Badge>
      default:
        return <Badge variant="secondary">Unbekannt</Badge>
    }
  }

  return (
    <>
      <Header fixed>
        <Search />
        <div className='ml-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-wrap items-center justify-between space-y-2 gap-x-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight flex items-center gap-2'>
              <IconBuilding className="h-6 w-6" />
              Unternehmenseinstellungen
            </h2>
            <p className='text-muted-foreground'>
              Verwalten Sie Ihre Unternehmensdaten und Zertifizierungen
            </p>
          </div>
          {unsavedChanges && (
            <Badge variant="destructive" className="animate-pulse">
              <IconAlertCircle className="w-3 h-3 mr-1" />
              Nicht gespeicherte Änderungen
            </Badge>
          )}
        </div>

        <Tabs defaultValue="grunddaten" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="grunddaten" className="text-xs">Grunddaten</TabsTrigger>
            <TabsTrigger value="profil" className="text-xs">Profil</TabsTrigger>
            <TabsTrigger value="zertifikate" className="text-xs">Zertifikate</TabsTrigger>
            <TabsTrigger value="praequali" className="text-xs">Präqualifikation</TabsTrigger>
          </TabsList>

          {/* Grunddaten Tab */}
          <TabsContent value="grunddaten" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IconFileText className="h-5 w-5" />
                  Grunddaten
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Firmenname</Label>
                  <Input
                    id="companyName"
                    value={companyData.companyName}
                    disabled={true}
                    className="disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="legalForm">Rechtsform</Label>
                  <Select value={companyData.legalForm} disabled={!editMode}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GmbH">GmbH</SelectItem>
                      <SelectItem value="AG">AG</SelectItem>
                      <SelectItem value="UG">UG (haftungsbeschränkt)</SelectItem>
                      <SelectItem value="KG">KG</SelectItem>
                      <SelectItem value="OHG">OHG</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {/* Adresse Sektion */}
                <div className="space-y-2">
                  <Label htmlFor="street">Straße und Hausnummer</Label>
                  <Input
                    id="street"
                    value={companyData.address.street}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        address: { ...prev.address, street: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">Stadt</Label>
                  <Input
                    id="city"
                    value={companyData.address.city}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        address: { ...prev.address, city: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">PLZ</Label>
                  <Input
                    id="postalCode"
                    value={companyData.address.postalCode}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        address: { ...prev.address, postalCode: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Land</Label>
                  <Input
                    id="country"
                    value={companyData.address.country}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        address: { ...prev.address, country: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                
                {/* Kontakt Sektion */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    value={companyData.contact.phone}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, phone: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fax">Fax</Label>
                  <Input
                    id="fax"
                    value={companyData.contact.fax}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, fax: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={companyData.contact.email}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={companyData.contact.website}
                    disabled={!editMode}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        contact: { ...prev.contact, website: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Save Button am Ende der Grunddaten */}
            <div className="flex justify-end">
              <Button
                onClick={editMode ? handleSave : toggleEditMode}
                className="min-w-32"
              >
                {editMode ? (
                  <>
                    <IconDeviceFloppy className="h-4 w-4 mr-2" />
                    Speichern
                  </>
                ) : (
                  <>
                    <IconEdit className="h-4 w-4 mr-2" />
                    Bearbeiten
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Profil Tab */}
          <TabsContent value="profil" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IconBuilding className="h-5 w-5" />
                  Unternehmensprofil
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="description">Unternehmensbeschreibung</Label>
                  <Textarea
                    id="description"
                    value={companyData.profile.description}
                    disabled={!editMode}
                    rows={4}
                    onChange={(e) => {
                      setCompanyData(prev => ({
                        ...prev,
                        profile: { ...prev.profile, description: e.target.value }
                      }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="employeeCount">Mitarbeiteranzahl</Label>
                    <Select value={companyData.profile.employeeCount} disabled={!editMode}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10 Mitarbeiter</SelectItem>
                        <SelectItem value="11-50">11-50 Mitarbeiter</SelectItem>
                        <SelectItem value="50-100">50-100 Mitarbeiter</SelectItem>
                        <SelectItem value="100-250">100-250 Mitarbeiter</SelectItem>
                        <SelectItem value="250+">250+ Mitarbeiter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Hauptleistungen</Label>
                  <div className="flex flex-wrap gap-2">
                    {companyData.profile.mainServices.map((service, index) => (
                      <Badge key={index} variant="secondary" className="px-3 py-1">
                        {service}
                        {editMode && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-2 h-4 w-4 p-0"
                            onClick={() => {
                              const newServices = companyData.profile.mainServices.filter((_, i) => i !== index)
                              setCompanyData(prev => ({
                                ...prev,
                                profile: { ...prev.profile, mainServices: newServices }
                              }))
                              setUnsavedChanges(true)
                            }}
                          >
                            <IconX className="h-3 w-3" />
                          </Button>
                        )}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>Spezialisierungen</Label>
                  <div className="flex flex-wrap gap-2">
                    {companyData.profile.specializations.map((spec, index) => (
                      <Badge key={index} variant="outline" className="px-3 py-1">
                        {spec}
                        {editMode && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-2 h-4 w-4 p-0"
                            onClick={() => {
                              const newSpecs = companyData.profile.specializations.filter((_, i) => i !== index)
                              setCompanyData(prev => ({
                                ...prev,
                                profile: { ...prev.profile, specializations: newSpecs }
                              }))
                              setUnsavedChanges(true)
                            }}
                          >
                            <IconX className="h-3 w-3" />
                          </Button>
                        )}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Save Button am Ende des Profils */}
            <div className="flex justify-end">
              <Button
                onClick={editMode ? handleSave : toggleEditMode}
                className="min-w-32"
              >
                {editMode ? (
                  <>
                    <IconDeviceFloppy className="h-4 w-4 mr-2" />
                    Speichern
                  </>
                ) : (
                  <>
                    <IconEdit className="h-4 w-4 mr-2" />
                    Bearbeiten
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Zertifikate Tab */}
          <TabsContent value="zertifikate" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IconCertificate className="h-5 w-5" />
                  Zertifizierungen & Qualifikationen
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {companyData.certifications.map((cert, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold flex items-center gap-2">
                          <IconShield className="h-4 w-4" />
                          {cert.name}
                        </h4>
                        {getCertificationStatus(cert.status)}
                      </div>
                      <div className="text-sm text-muted-foreground flex items-center gap-2">
                        <IconCalendar className="h-4 w-4" />
                        Gültig bis: {new Date(cert.validUntil).toLocaleDateString('de-DE')}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <IconFileText className="h-4 w-4 mr-2" />
                          Anzeigen
                        </Button>
                        <Button variant="outline" size="sm">
                          <IconEdit className="h-4 w-4 mr-2" />
                          Bearbeiten
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Save Button am Ende der Zertifikate */}
            <div className="flex justify-end">
              <Button variant="outline" size="sm">
                <IconTool className="h-4 w-4 mr-2" />
                Neues Zertifikat
              </Button>
            </div>
          </TabsContent>

          {/* Präqualifikation Tab */}
          <TabsContent value="praequali" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <IconId className="h-5 w-5" />
                  Präqualifikationsstatus
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {companyData.prequalification.status}
                    </div>
                    <div className="text-sm text-muted-foreground">Status</div>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-2xl font-bold">
                      {new Date(companyData.prequalification.validUntil).toLocaleDateString('de-DE')}
                    </div>
                    <div className="text-sm text-muted-foreground">Gültig bis</div>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-2xl font-bold">
                      {companyData.prequalification.registries.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Register</div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-semibold">Registrierungen</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {companyData.prequalification.registries.map((registry, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{registry}</span>
                          <Badge variant="default" className="bg-green-100 text-green-800">
                            <IconCheck className="w-3 h-3 mr-1" />
                            Aktiv
                          </Badge>
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Zuletzt aktualisiert: vor 2 Wochen
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button>
                    <IconCertificate className="h-4 w-4 mr-2" />
                    Präqualifikation erneuern
                  </Button>
                  <Button variant="outline">
                    <IconFileText className="h-4 w-4 mr-2" />
                    Dokumente herunterladen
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