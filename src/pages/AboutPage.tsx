import { useTranslation } from 'react-i18next'
import keyPhoto from '../assets/nonno-key.webp'
import './AboutPage.css'

export function AboutPage() {
  const { t } = useTranslation('common')

  return (
    <div>
      <header className="page-hero">
        <h1>{t('about.title')}</h1>
      </header>

      <div className="about">
        <div className="about__text">
          <p>{t('about.storyChildhood')}</p>
          <p>{t('about.storyCommunity')}</p>
          <p>{t('about.storyUniversity')}</p>
        </div>

        <figure className="about__figure">
          <img src={keyPhoto} width={900} height={1200} alt={t('about.photoAlt')} />
          <figcaption>{t('about.photoCaption')}</figcaption>
        </figure>
      </div>
    </div>
  )
}
