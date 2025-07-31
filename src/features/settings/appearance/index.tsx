import ContentSection from '../components/content-section'
import { AppearanceForm } from './appearance-form'

export default function SettingsAppearance() {
  return (
    <ContentSection
      title='Erscheinungsbild'
      desc='Passen Sie das Erscheinungsbild der App an. Wechseln Sie automatisch zwischen Tag- und Nachtthemen.'
    >
      <AppearanceForm />
    </ContentSection>
  )
}
