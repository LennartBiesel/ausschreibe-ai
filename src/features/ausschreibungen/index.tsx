import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { columns } from './components/columns'
import { DataTable } from './components/data-table'
import { AusschreibungenDialogs } from './components/ausschreibungen-dialogs'
import { AusschreibungenPrimaryButtons } from './components/ausschreibungen-primary-buttons'
import AusschreibungenProvider from './context/ausschreibungen-context'
import { ausschreibungen } from './data/ausschreibungen'

export default function Ausschreibungen() {
  return (
    <AusschreibungenProvider>
      <Header fixed>
        <Search />
        <div className='ml-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2 gap-x-4'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Ausschreibungen</h2>
            <p className='text-muted-foreground'>
              Hier ist eine Liste Ihrer Ausschreibungen für diesen Monat!
            </p>
          </div>
          <AusschreibungenPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <DataTable data={ausschreibungen} columns={columns} />
        </div>
      </Main>

      <AusschreibungenDialogs />
    </AusschreibungenProvider>
  )
}
