import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { RecentSales } from './components/recent-sales'
import { 
  IconUsers, 
  IconFileText, 
  IconTarget,
  IconAlertTriangle,
  IconClock,
  IconChecks,
  IconEye
} from '@tabler/icons-react'

export default function Dashboard() {
  return (
    <>
      {/* ===== Top Heading ===== */}
      <Header>
        <TopNav links={topNav} />
        <div className='ml-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      {/* ===== Main ===== */}
      <Main>
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
            <p className='text-muted-foreground'>
              Übersicht über Ihre Ausschreibungsaktivitäten und Performance
            </p>
          </div>
          <div className='flex items-center space-x-2'>
            <Button variant='outline'>
              <IconEye className='mr-2 h-4 w-4' />
              Alle Ausschreibungen
            </Button>
            <Button>
              <IconFileText className='mr-2 h-4 w-4' />
              Neue Bewerbung
            </Button>
          </div>
        </div>
        <div className='space-y-6'>
          {/* Key Metrics */}
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            <Card>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>
                  Aktive Bewerbungen
                </CardTitle>
                <IconFileText className='h-4 w-4 text-muted-foreground' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>23</div>
                <p className='text-muted-foreground text-xs'>
                  Laufende Bewerbungsverfahren
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>
                  Dringende Fristen
                </CardTitle>
                <IconAlertTriangle className='h-4 w-4 text-orange-500' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold text-orange-600'>3</div>
                <p className='text-muted-foreground text-xs'>
                  Abgaben in den nächsten 7 Tagen
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>
                  Neue Ausschreibungen
                </CardTitle>
                <IconTarget className='h-4 w-4 text-green-600' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold text-green-600'>12</div>
                <p className='text-muted-foreground text-xs'>
                  Passend zu Ihrem Profil
                </p>
              </CardContent>
            </Card>
          </div>
          
          {/* Main Content */}
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className='flex items-center gap-2'>
                  <IconClock className='h-5 w-5 text-orange-600' />
                  Anstehende Fristen
                </CardTitle>
                <CardDescription>
                  Bewerbungen, die bald abgegeben werden müssen
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='border-l-4 border-red-500 pl-4 py-2'>
                  <h4 className='font-medium text-sm'>Neubau Grundschule Berlin-Mitte</h4>
                  <p className='text-xs text-muted-foreground'>Abgabe: 15. Aug 2024</p>
                  <p className='text-xs text-red-600 font-medium'>Noch 5 Tage</p>
                </div>
                <div className='border-l-4 border-orange-500 pl-4 py-2'>
                  <h4 className='font-medium text-sm'>Sanierung Rathaus Charlottenburg</h4>
                  <p className='text-xs text-muted-foreground'>Abgabe: 22. Aug 2024</p>
                  <p className='text-xs text-orange-600 font-medium'>Noch 12 Tage</p>
                </div>
                <div className='border-l-4 border-yellow-500 pl-4 py-2'>
                  <h4 className='font-medium text-sm'>Straßenbau Unter den Linden</h4>
                  <p className='text-xs text-muted-foreground'>Abgabe: 28. Aug 2024</p>
                  <p className='text-xs text-yellow-600 font-medium'>Noch 18 Tage</p>
                </div>
                <Button variant='outline' className='w-full mt-4'>
                  <IconEye className='mr-2 h-4 w-4' />
                  Alle Fristen anzeigen
                </Button>
              </CardContent>
            </Card>
            
            {/* Current Tenders */}
            <Card>
              <CardHeader>
                <CardTitle>Aktuelle Ausschreibungen</CardTitle>
                <CardDescription>
                  Neue passende Ausschreibungen für Sie
                </CardDescription>
              </CardHeader>
              <CardContent className='p-0'>
                <RecentSales />
              </CardContent>
            </Card>
          </div>
          
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <IconChecks className='h-5 w-5 text-blue-600' />
                Schnellaktionen
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
                <Button className='flex flex-col h-20 gap-2'>
                  <IconFileText className='h-6 w-6' />
                  <span className='text-xs'>Neue Bewerbung</span>
                </Button>
                <Button variant='outline' className='flex flex-col h-20 gap-2'>
                  <IconEye className='h-6 w-6' />
                  <span className='text-xs'>Ausschreibungen</span>
                </Button>
                <Button variant='outline' className='flex flex-col h-20 gap-2'>
                  <IconUsers className='h-6 w-6' />
                  <span className='text-xs'>Meine Bewerbungen</span>
                </Button>
                <Button variant='outline' className='flex flex-col h-20 gap-2'>
                  <IconTarget className='h-6 w-6' />
                  <span className='text-xs'>Gewonnene Aufträge</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Main>
    </>
  )
}

const topNav = [
  {
    title: 'Dashboard',
    href: 'dashboard/overview',
    isActive: true,
    disabled: false,
  },
  {
    title: 'Meine Bewerbungen',
    href: 'dashboard/applications',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Gewonnene Aufträge',
    href: 'dashboard/contracts',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Kalender',
    href: 'dashboard/calendar',
    isActive: false,
    disabled: true,
  },
]
