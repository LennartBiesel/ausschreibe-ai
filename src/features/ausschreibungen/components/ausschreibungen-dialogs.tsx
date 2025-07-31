import { showSubmittedData } from '@/utils/show-submitted-data'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { useAusschreibungen } from '../context/ausschreibungen-context'

export function AusschreibungenDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useAusschreibungen()
  return (
    <>
      {/* Placeholder for future dialogs */}
      {currentRow && (
        <ConfirmDialog
          key='ausschreibung-delete'
          destructive
          open={open === 'delete'}
          onOpenChange={() => {
            setOpen('delete')
            setTimeout(() => {
              setCurrentRow(null)
            }, 500)
          }}
          handleConfirm={() => {
            setOpen(null)
            setTimeout(() => {
              setCurrentRow(null)
            }, 500)
            showSubmittedData({
              id: currentRow.id,
              title: currentRow.title,
            })
          }}
          title={`Ausschreibung "${currentRow.title}" löschen`}
          desc='Diese Ausschreibung wird dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.'
        />
      )}
    </>
  )
}
