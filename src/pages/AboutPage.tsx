import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import keyPhoto from '../assets/nonno-key.webp'
import './AboutPage.css'

export function AboutPage() {
  const { t } = useTranslation('common')
  const lightboxRef = useRef<HTMLDialogElement>(null)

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
          <button
            type="button"
            className="about__photo"
            aria-label={t('about.photoEnlarge')}
            onClick={() => lightboxRef.current?.showModal()}
          >
            <img src={keyPhoto} width={900} height={1200} alt={t('about.photoAlt')} />
          </button>
          <figcaption>{t('about.photoCaption')}</figcaption>
        </figure>
      </div>

      {/* Native modal dialog: focus trap, Esc to close and focus restore come for free.
          It fills the viewport, so a click on the dialog itself is a click outside the photo. */}
      <dialog
        ref={lightboxRef}
        className="lightbox"
        aria-label={t('about.photoAlt')}
        onClick={() => lightboxRef.current?.close()}
      >
        <button type="button" className="lightbox__close" aria-label={t('about.photoClose')}>
          ×
        </button>
        <img src={keyPhoto} alt={t('about.photoAlt')} />
        <p>{t('about.photoCaption')}</p>
      </dialog>
    </div>
  )
}
