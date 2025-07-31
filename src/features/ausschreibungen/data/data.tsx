import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUp,
  IconCircle,
  IconCircleCheck,
  IconCircleX,
  IconExclamationCircle,
  IconStopwatch,
} from '@tabler/icons-react'

export const labels = [
  {
    value: 'software',
    label: 'Software',
  },
  {
    value: 'infrastructure',
    label: 'Infrastruktur',
  },
  {
    value: 'security',
    label: 'Sicherheit',
  },
  {
    value: 'mobile',
    label: 'Mobile',
  },
  {
    value: 'ai',
    label: 'KI',
  },
  {
    value: 'accessibility',
    label: 'Barrierefreiheit',
  },
  {
    value: 'database',
    label: 'Datenbank',
  },
  {
    value: 'automation',
    label: 'Automatisierung',
  },
  {
    value: 'data',
    label: 'Daten',
  },
  {
    value: 'monitoring',
    label: 'Monitoring',
  },
]

export const statuses = [
  {
    value: 'backlog',
    label: 'Backlog',
    icon: IconExclamationCircle,
  },
  {
    value: 'todo',
    label: 'Zu erledigen',
    icon: IconCircle,
  },
  {
    value: 'in progress',
    label: 'In Bearbeitung',
    icon: IconStopwatch,
  },
  {
    value: 'done',
    label: 'Abgeschlossen',
    icon: IconCircleCheck,
  },
  {
    value: 'canceled',
    label: 'Abgebrochen',
    icon: IconCircleX,
  },
]

export const priorities = [
  {
    label: 'Niedrig',
    value: 'low',
    icon: IconArrowDown,
  },
  {
    label: 'Mittel',
    value: 'medium',
    icon: IconArrowRight,
  },
  {
    label: 'Hoch',
    value: 'high',
    icon: IconArrowUp,
  },
]
