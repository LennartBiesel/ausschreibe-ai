import {
  IconBarrierBlock,
  IconBrowserCheck,
  IconBug,
  IconChecklist,
  IconError404,
  IconHelp,
  IconLayoutDashboard,
  IconLock,
  IconLockAccess,
  IconNotification,
  IconPalette,
  IconSearch,
  IconServerOff,
  IconSettings,
  IconTool,
  IconUserCog,
  IconUserOff,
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
          title: 'Ausschreibungen',
          url: '/ausschreibungen',
          icon: IconChecklist,
        },
        {
          title: 'AI Suche',
          url: '/ai-suche',
          icon: IconSearch,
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
      title: 'Seiten',
      items: [
        {
          title: 'Authentifizierung',
          icon: IconLockAccess,
          items: [
            {
              title: 'Anmelden',
              url: '/sign-in',
            },
            {
              title: 'Anmelden (2 Spalten)',
              url: '/sign-in-2',
            },
            {
              title: 'Registrieren',
              url: '/sign-up',
            },
            {
              title: 'Passwort vergessen',
              url: '/forgot-password',
            },
            {
              title: 'Einmalpasswort',
              url: '/otp',
            },
          ],
        },
        {
          title: 'Fehlerseiten',
          icon: IconBug,
          items: [
            {
              title: 'Nicht autorisiert',
              url: '/401',
              icon: IconLock,
            },
            {
              title: 'Verboten',
              url: '/403',
              icon: IconUserOff,
            },
            {
              title: 'Nicht gefunden',
              url: '/404',
              icon: IconError404,
            },
            {
              title: 'Interner Serverfehler',
              url: '/500',
              icon: IconServerOff,
            },
            {
              title: 'Wartungsfehler',
              url: '/503',
              icon: IconBarrierBlock,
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
