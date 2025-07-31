import ContentSection from '../components/content-section'
import ProfileForm from './profile-form'

export default function SettingsProfile() {
  return (
    <ContentSection
      title='Profil'
      desc='So werden andere Sie auf der Website sehen.'
    >
      <ProfileForm />
    </ContentSection>
  )
}
