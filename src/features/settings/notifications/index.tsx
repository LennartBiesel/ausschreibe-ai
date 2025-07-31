import ContentSection from '../components/content-section'
import { NotificationsForm } from './notifications-form'

export default function SettingsNotifications() {
  return (
    <ContentSection
      title='Benachrichtigungen'
      desc='Konfigurieren Sie, wie Sie Benachrichtigungen erhalten.'
    >
      <NotificationsForm />
    </ContentSection>
  )
}
