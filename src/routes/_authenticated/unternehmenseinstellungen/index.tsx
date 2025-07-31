import { createFileRoute } from '@tanstack/react-router'
import Unternehmenseinstellungen from '@/features/unternehmenseinstellungen'

export const Route = createFileRoute('/_authenticated/unternehmenseinstellungen/')({
  component: Unternehmenseinstellungen,
})
