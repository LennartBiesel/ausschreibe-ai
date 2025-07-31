import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { Ausschreibung } from '../data/schema'

type AusschreibungenDialogType = 'create' | 'update' | 'delete' | 'import'

interface AusschreibungenContextType {
  open: AusschreibungenDialogType | null
  setOpen: (str: AusschreibungenDialogType | null) => void
  currentRow: Ausschreibung | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Ausschreibung | null>>
}

const AusschreibungenContext = React.createContext<AusschreibungenContextType | null>(null)

interface Props {
  children: React.ReactNode
}

export default function AusschreibungenProvider({ children }: Props) {
  const [open, setOpen] = useDialogState<AusschreibungenDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Ausschreibung | null>(null)
  return (
    <AusschreibungenContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </AusschreibungenContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAusschreibungen = () => {
  const ausschreibungenContext = React.useContext(AusschreibungenContext)

  if (!ausschreibungenContext) {
    throw new Error('useAusschreibungen has to be used within <AusschreibungenContext>')
  }

  return ausschreibungenContext
}
