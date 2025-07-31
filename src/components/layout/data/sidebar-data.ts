import {
  IconBrowserCheck,
  IconChecklist,
  IconHelp,
  IconLayoutDashboard,
  IconNotification,
  IconPalette,
  IconSearch,
  IconSettings,
  IconTool,
  IconUserCog,
} from '@tabler/icons-react'
import { ClerkLogo } from '@/assets/clerk-logo'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  navGroups: [
    {
      title: 'Allgemein',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: IconLayoutDashboard,
        },
        {
          title: 'AI Suche',
          url: '/ai-suche',
          icon: IconSearch,
        },
        {
          title: 'Ausschreibungen',
          url: '/ausschreibungen',
          icon: IconChecklist,
        },
        {
          title: 'Unternehmen',
          url: '/unternehmen',
          icon: IconSettings,
        },
        // {
        //   title: 'Chats',
        //   url: '/chats',
        //   badge: '3',
        //   icon: IconMessages,
        // },
        {
          title: 'Gesichert durch Clerk',
          icon: ClerkLogo,
          items: [
            {
              title: 'Anmelden',
              url: '/clerk/sign-in',
            },
            {
              title: 'Registrieren',
              url: '/clerk/sign-up',
            },
          ],
        },
      ],
    },
    {
      title: 'Sonstiges',
      items: [
        {
          title: 'Einstellungen',
          icon: IconSettings,
          items: [
            {
              title: 'Profil',
              url: '/settings',
              icon: IconUserCog,
            },
            {
              title: 'Konto',
              url: '/settings/account',
              icon: IconTool,
            },
            {
              title: 'Erscheinungsbild',
              url: '/settings/appearance',
              icon: IconPalette,
            },
            {
              title: 'Benachrichtigungen',
              url: '/settings/notifications',
              icon: IconNotification,
            },
            {
              title: 'Anzeige',
              url: '/settings/display',
              icon: IconBrowserCheck,
            },
          ],
        },
        {
          title: 'Hilfe-Center',
          url: '/help-center',
          icon: IconHelp,
        },
      ],
    },
  ],
}
