import { createFileRoute } from '@tanstack/react-router'
import AISuche from '@/features/ai-suche'

export const Route = createFileRoute('/_authenticated/ai-suche/')({
  component: AISuche,
})
