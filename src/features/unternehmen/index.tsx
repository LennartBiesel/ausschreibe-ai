import { useState } from 'react'
import {
  IconBuilding,
  IconMapPin,
  IconPhone,
  IconUser,
  IconFileText,
  IconShield,
  IconCertificate,
  IconTool,
  IconCalendar,
  IconBuildingBank,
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
  const [editMode, setEditMode] = useState<Record<string, boolean>>({})
  const [unsavedChanges, setUnsavedChanges] = useState(false)

  const toggleEditMode = (section: string) => {
    setEditMode(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleSave = (section: string) => {
    setEditMode(prev => ({
      ...prev,
      [section]: false
    }))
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
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="grunddaten" className="text-xs">Grunddaten</TabsTrigger>
            <TabsTrigger value="kontakt" className="text-xs">Kontakt</TabsTrigger>
            <TabsTrigger value="profil" className="text-xs">Profil</TabsTrigger>
            <TabsTrigger value="zertifikate" className="text-xs">Zertifikate</TabsTrigger>
            <TabsTrigger value="finanzen" className="text-xs">Finanzen</TabsTrigger>
            <TabsTrigger value="praequali" className="text-xs">Präqualifikation</TabsTrigger>
          </TabsList>

          {/* Grunddaten Tab */}
          <TabsContent value="grunddaten" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <IconFileText className="h-5 w-5" />
                  Unternehmensgrundlagen
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => editMode.grunddaten ? handleSave('grunddaten') : toggleEditMode('grunddaten')}
                >
                  {editMode.grunddaten ? (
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
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Firmenname</Label>
                  <Input
                    id="companyName"
                    value={companyData.companyName}
                    disabled={!editMode.grunddaten}
                    onChange={(e) => {
                      setCompanyData(prev => ({ ...prev, companyName: e.target.value }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="legalForm">Rechtsform</Label>
                  <Select value={companyData.legalForm} disabled={!editMode.grunddaten}>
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
                <div className="space-y-2">
                  <Label htmlFor="registrationNumber">Handelsregisternummer</Label>
                  <Input
                    id="registrationNumber"
                    value={companyData.registrationNumber}
                    disabled={!editMode.grunddaten}
                    onChange={(e) => {
                      setCompanyData(prev => ({ ...prev, registrationNumber: e.target.value }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="foundingDate">Gründungsdatum</Label>
                  <Input
                    id="foundingDate"
                    type="date"
                    value={companyData.foundingDate}
                    disabled={!editMode.grunddaten}
                    onChange={(e) => {
                      setCompanyData(prev => ({ ...prev, foundingDate: e.target.value }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxNumber">Steuernummer</Label>
                  <Input
                    id="taxNumber"
                    value={companyData.taxNumber}
                    disabled={!editMode.grunddaten}
                    onChange={(e) => {
                      setCompanyData(prev => ({ ...prev, taxNumber: e.target.value }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vatNumber">Umsatzsteuer-ID</Label>
                  <Input
                    id="vatNumber"
                    value={companyData.vatNumber}
                    disabled={!editMode.grunddaten}
                    onChange={(e) => {
                      setCompanyData(prev => ({ ...prev, vatNumber: e.target.value }))
                      setUnsavedChanges(true)
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kontakt Tab */}
          <TabsContent value="kontakt" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <IconMapPin className="h-5 w-5" />
                    Adresse
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => editMode.address ? handleSave('address') : toggleEditMode('address')}
                  >
                    {editMode.address ? <IconDeviceFloppy className="h-4 w-4" /> : <IconEdit className="h-4 w-4" />}
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="street">Straße und Hausnummer</Label>
                    <Input
                      id="street"
                      value={companyData.address.street}
                      disabled={!editMode.address}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          address: { ...prev.address, street: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="postalCode">PLZ</Label>
                      <Input
                        id="postalCode"
                        value={companyData.address.postalCode}
                        disabled={!editMode.address}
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
                      <Label htmlFor="city">Stadt</Label>
                      <Input
                        id="city"
                        value={companyData.address.city}
                        disabled={!editMode.address}
                        onChange={(e) => {
                          setCompanyData(prev => ({
                            ...prev,
                            address: { ...prev.address, city: e.target.value }
                          }))
                          setUnsavedChanges(true)
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="country">Land</Label>
                    <Input
                      id="country"
                      value={companyData.address.country}
                      disabled={!editMode.address}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          address: { ...prev.address, country: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <IconPhone className="h-5 w-5" />
                    Kontaktdaten
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => editMode.contact ? handleSave('contact') : toggleEditMode('contact')}
                  >
                    {editMode.contact ? <IconDeviceFloppy className="h-4 w-4" /> : <IconEdit className="h-4 w-4" />}
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      value={companyData.contact.phone}
                      disabled={!editMode.contact}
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
                      disabled={!editMode.contact}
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
                      disabled={!editMode.contact}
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
                      disabled={!editMode.contact}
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
            </div>

            {/* Management Section */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <IconUser className="h-5 w-5" />
                  Geschäftsführung & Vertretung
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => editMode.management ? handleSave('management') : toggleEditMode('management')}
                >
                  {editMode.management ? <IconDeviceFloppy className="h-4 w-4" /> : <IconEdit className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {companyData.management.map((manager, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg">
                      <div className="space-y-2">
                        <Label>Name</Label>
                        <Input
                          value={manager.name}
                          disabled={!editMode.management}
                          onChange={(e) => {
                            const newManagement = [...companyData.management]
                            newManagement[index].name = e.target.value
                            setCompanyData(prev => ({ ...prev, management: newManagement }))
                            setUnsavedChanges(true)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Position</Label>
                        <Input
                          value={manager.position}
                          disabled={!editMode.management}
                          onChange={(e) => {
                            const newManagement = [...companyData.management]
                            newManagement[index].position = e.target.value
                            setCompanyData(prev => ({ ...prev, management: newManagement }))
                            setUnsavedChanges(true)
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>E-Mail</Label>
                        <Input
                          type="email"
                          value={manager.email}
                          disabled={!editMode.management}
                          onChange={(e) => {
                            const newManagement = [...companyData.management]
                            newManagement[index].email = e.target.value
                            setCompanyData(prev => ({ ...prev, management: newManagement }))
                            setUnsavedChanges(true)
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profil Tab */}
          <TabsContent value="profil" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <IconBuilding className="h-5 w-5" />
                  Unternehmensprofil
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => editMode.profile ? handleSave('profile') : toggleEditMode('profile')}
                >
                  {editMode.profile ? <IconDeviceFloppy className="h-4 w-4" /> : <IconEdit className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="description">Unternehmensbeschreibung</Label>
                  <Textarea
                    id="description"
                    value={companyData.profile.description}
                    disabled={!editMode.profile}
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
                    <Select value={companyData.profile.employeeCount} disabled={!editMode.profile}>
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
                  <div className="space-y-2">
                    <Label htmlFor="annualRevenue">Jahresumsatz</Label>
                    <Select value={companyData.profile.annualRevenue} disabled={!editMode.profile}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="&lt; 1 Mio. €">&lt; 1 Mio. €</SelectItem>
                        <SelectItem value="1-5 Mio. €">1-5 Mio. €</SelectItem>
                        <SelectItem value="5-10 Mio. €">5-10 Mio. €</SelectItem>
                        <SelectItem value="10-50 Mio. €">10-50 Mio. €</SelectItem>
                        <SelectItem value="50+ Mio. €">50+ Mio. €</SelectItem>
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
                        {editMode.profile && (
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
                        {editMode.profile && (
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
          </TabsContent>

          {/* Zertifikate Tab */}
          <TabsContent value="zertifikate" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <IconCertificate className="h-5 w-5" />
                  Zertifizierungen & Qualifikationen
                </CardTitle>
                <Button variant="outline" size="sm">
                  <IconTool className="h-4 w-4 mr-2" />
                  Neues Zertifikat
                </Button>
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
          </TabsContent>

          {/* Finanzen Tab */}
          <TabsContent value="finanzen" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <IconBuildingBank className="h-5 w-5" />
                  Finanzinformationen
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => editMode.financial ? handleSave('financial') : toggleEditMode('financial')}
                >
                  {editMode.financial ? <IconDeviceFloppy className="h-4 w-4" /> : <IconEdit className="h-4 w-4" />}
                </Button>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankName">Bankname</Label>
                    <Input
                      id="bankName"
                      value={companyData.financial.bankName}
                      disabled={!editMode.financial}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          financial: { ...prev.financial, bankName: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="iban">IBAN</Label>
                    <Input
                      id="iban"
                      value={companyData.financial.iban}
                      disabled={!editMode.financial}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          financial: { ...prev.financial, iban: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bic">BIC</Label>
                    <Input
                      id="bic"
                      value={companyData.financial.bic}
                      disabled={!editMode.financial}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          financial: { ...prev.financial, bic: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="creditRating">Bonitätsbewertung</Label>
                    <Input
                      id="creditRating"
                      value={companyData.financial.creditRating}
                      disabled={!editMode.financial}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          financial: { ...prev.financial, creditRating: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bondingCapacity">Bürgschaftskapazität</Label>
                    <Input
                      id="bondingCapacity"
                      value={companyData.financial.bondingCapacity}
                      disabled={!editMode.financial}
                      onChange={(e) => {
                        setCompanyData(prev => ({
                          ...prev,
                          financial: { ...prev.financial, bondingCapacity: e.target.value }
                        }))
                        setUnsavedChanges(true)
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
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
