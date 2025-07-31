import { z } from 'zod'

// Schema für Ausschreibungen
export const ausschreibungSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.string(),
  label: z.string(),
  priority: z.string(),
})

export type Ausschreibung = z.infer<typeof ausschreibungSchema>
