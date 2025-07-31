import ContentSection from '../components/content-section'
import { AccountForm } from './account-form'

export default function SettingsAccount() {
  return (
    <ContentSection
      title='Konto'
      desc='Aktualisieren Sie Ihre Kontoeinstellungen. Legen Sie Ihre bevorzugte Sprache und Zeitzone fest.'
    >
      <AccountForm />
    </ContentSection>
  )
}
