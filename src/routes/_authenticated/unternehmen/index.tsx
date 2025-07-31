import { createFileRoute } from '@tanstack/react-router'
import Unternehmen from '@/features/unternehmen'

export const Route = createFileRoute('/_authenticated/unternehmen/')({
  component: Unternehmen,
})
