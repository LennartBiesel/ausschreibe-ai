import { showSubmittedData } from '@/utils/show-submitted-data'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { useAusschreibungen } from '../context/ausschreibungen-context'
import { AusschreibungenActionDialog } from './ausschreibungen-action-dialog'

export function AusschreibungenDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useAusschreibungen()
  return (
    <>
      <AusschreibungenActionDialog
        key='ausschreibung-create'
        open={open === 'create'}
        onOpenChange={() => setOpen(null)}
      />

      {currentRow && (
        <>
          <AusschreibungenActionDialog
            key={`ausschreibung-update-${currentRow.id}`}
            open={open === 'update'}
            onOpenChange={() => {
              setOpen(null)
              setTimeout(() => {
                setCurrentRow(null)
              }, 500)
            }}
            currentRow={currentRow}
          />

          <ConfirmDialog
            key='ausschreibung-delete'
            destructive
            open={open === 'delete'}
            onOpenChange={() => {
              setOpen(null)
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
        </>
      )}
    </>
  )
}
