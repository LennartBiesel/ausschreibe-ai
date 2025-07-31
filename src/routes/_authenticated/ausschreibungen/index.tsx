import { createFileRoute } from '@tanstack/react-router'

import Ausschreibungen from '@/features/ausschreibungen'

export const Route = createFileRoute('/_authenticated/ausschreibungen/')({
  component: Ausschreibungen,
})
