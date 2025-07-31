import ContentSection from '../components/content-section'
import { DisplayForm } from './display-form'

export default function SettingsDisplay() {
  return (
    <ContentSection
      title='Anzeige'
      desc="Schalten Sie Elemente ein oder aus, um zu steuern, was in der App angezeigt wird."
    >
      <DisplayForm />
    </ContentSection>
  )
}
