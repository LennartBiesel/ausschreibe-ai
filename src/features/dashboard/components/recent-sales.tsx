import { Badge } from '@/components/ui/badge'
import { IconBuilding, IconCalendar, IconMapPin, IconCurrencyEuro } from '@tabler/icons-react'

const ausschreibungen = [
  {
    id: 'A-2024-001',
    title: 'Neubau Grundschule Berlin-Mitte',
    auftraggeber: 'Bezirksamt Mitte',
    ort: 'Berlin',
    volumen: '2.850.000',
    frist: '15. Aug 2024',
    kategorie: 'Hochbau',
    status: 'Offen',
    daysLeft: 5
  },
  {
    id: 'A-2024-002', 
    title: 'Sanierung Rathaus Charlottenburg',
    auftraggeber: 'Land Berlin',
    ort: 'Berlin',
    volumen: '1.450.000',
    frist: '22. Aug 2024',
    kategorie: 'Sanierung',
    status: 'Beworben',
    daysLeft: 12
  },
  {
    id: 'A-2024-003',
    title: 'Straßenbau Unter den Linden',
    auftraggeber: 'Senatsverwaltung',
    ort: 'Berlin',
    volumen: '4.200.000',
    frist: '28. Aug 2024',
    kategorie: 'Tiefbau',
    status: 'Offen',
    daysLeft: 18
  },
  {
    id: 'A-2024-004',
    title: 'Brückensanierung Oberbaumbrücke',
    auftraggeber: 'Berliner Wasserbetriebe',
    ort: 'Berlin',
    volumen: '890.000',
    frist: '02. Sep 2024',
    kategorie: 'Infrastruktur',
    status: 'Watchlist',
    daysLeft: 23
  },
  {
    id: 'A-2024-005',
    title: 'Wohnbau Alexanderplatz',
    auftraggeber: 'HOWOGE Wohnungsbau',
    ort: 'Berlin',
    volumen: '12.500.000',
    frist: '10. Sep 2024',
    kategorie: 'Wohnungsbau',
    status: 'Offen',
    daysLeft: 31
  }
]

export function RecentSales() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Offen': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
      case 'Beworben': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100'  
      case 'Watchlist': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100'
    }
  }

  const getDaysLeftColor = (days: number) => {
    if (days <= 7) return 'text-red-600 dark:text-red-400'
    if (days <= 14) return 'text-orange-600 dark:text-orange-400'
    return 'text-muted-foreground'
  }

  return (
    <div className='space-y-6'>
      {ausschreibungen.map((ausschreibung) => (
        <div key={ausschreibung.id} className='flex flex-col space-y-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer'>
          <div className='flex items-start justify-between'>
            <div className='flex-1 space-y-2'>
              <div className='flex items-center gap-2'>
                <Badge variant='outline' className='text-xs font-mono'>
                  {ausschreibung.id}
                </Badge>
                <Badge className={`text-xs ${getStatusColor(ausschreibung.status)}`}>
                  {ausschreibung.status}
                </Badge>
              </div>
              
              <h4 className='font-medium text-sm leading-tight line-clamp-2'>
                {ausschreibung.title}
              </h4>
              
              <div className='flex flex-wrap gap-3 text-xs text-muted-foreground'>
                <div className='flex items-center gap-1'>
                  <IconBuilding className='h-3 w-3' />
                  <span>{ausschreibung.auftraggeber}</span>
                </div>
                <div className='flex items-center gap-1'>
                  <IconMapPin className='h-3 w-3' />
                  <span>{ausschreibung.ort}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className='flex items-center justify-between pt-2 border-t'>
            <div className='flex items-center gap-1 text-sm font-medium'>
              <IconCurrencyEuro className='h-4 w-4 text-green-600' />
              <span>{ausschreibung.volumen} €</span>
            </div>
            
            <div className='flex items-center gap-1 text-xs'>
              <IconCalendar className='h-3 w-3' />
              <span className={getDaysLeftColor(ausschreibung.daysLeft)}>
                {ausschreibung.daysLeft} Tage
              </span>
            </div>
          </div>
          
          <Badge variant='secondary' className='self-start text-xs'>
            {ausschreibung.kategorie}
          </Badge>
        </div>
      ))}
      
      <div className='text-center pt-2'>
        <button className='text-sm text-primary hover:underline'>
          Alle Ausschreibungen anzeigen →
        </button>
      </div>
    </div>
  )
}
