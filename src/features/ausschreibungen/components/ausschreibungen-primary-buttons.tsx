import { IconDownload, IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { useAusschreibungen } from '../context/ausschreibungen-context'

export function AusschreibungenPrimaryButtons() {
  const { setOpen } = useAusschreibungen()
  return (
    <div className='flex gap-2'>
      <Button
        variant='outline'
        className='space-x-1'
        onClick={() => setOpen('import')}
      >
        <span>Importieren</span> <IconDownload size={18} />
      </Button>
      <Button className='space-x-1' onClick={() => setOpen('create')}>
        <span>Erstellen</span> <IconPlus size={18} />
      </Button>
    </div>
  )
}
