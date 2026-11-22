import { site } from '../site.config'
import { useLang } from '../lib/i18n'
import { IconArrow, IconStar } from './icons'

function Stars({ n }: { n: number }) {
  const full = Math.max(0, Math.min(5, Math.round(n)))
  return (
    <span className="stars" role="img" aria-label={`${full} / 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <IconStar key={i} size={16} filled={i < full} />
      ))}
    </span>
  )
}

/** Google reviews: "leave a review" + "read reviews" links, plus any real reviews pasted into site.config.ts. */
export function ReviewsSection({ compact = false }: { compact?: boolean }) {
  const { t } = useLang()
  const { writeUrl, readUrl, featured } = site.reviews
  if (!writeUrl && !readUrl) return null

  const buttons = (
    <div className="row">
      {writeUrl && (
        <a className="btn btn-primary" href={writeUrl} target="_blank" rel="noopener noreferrer">
          <IconStar size={18} />
          <span>{t('Leave a Google review', 'Déjanos una reseña en Google')}</span>
        </a>
      )}
      {readUrl && (
        <a className="text-link" href={readUrl} target="_blank" rel="noopener noreferrer">
          {t('Read our reviews on Google', 'Lee nuestras reseñas en Google')} <IconArrow size={18} />
        </a>
      )}
    </div>
  )

  if (compact) {
    return (
      <div className="card reviews-card">
        <p className="eyebrow">{t('Google reviews', 'Reseñas de Google')}</p>
        <h2>{t('Worked with us?', '¿Ya trabajaste con nosotros?')}</h2>
        <p className="muted">
          {t(
            'A quick Google review helps a small local business like ours a lot.',
            'Una reseña rápida en Google ayuda mucho a un negocio local pequeño como el nuestro.',
          )}
        </p>
        {buttons}
      </div>
    )
  }

  return (
    <section className="section" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews">
          <div className="reviews-head">
            <p className="eyebrow">{t('Google reviews', 'Reseñas de Google')}</p>
            <h2 id="reviews-title">{t('What people are saying', 'Lo que dicen nuestros clientes')}</h2>
            <p className="muted">
              {featured.length > 0
                ? t('See what others have said, or share your own experience.', 'Mira lo que otros han dicho o comparte tu experiencia.')
                : t(
                    'See what others have said about us on Google. Worked with us? A quick review helps a small local business like ours a lot.',
                    'Mira lo que otros dicen de nosotros en Google. ¿Ya trabajaste con nosotros? Una reseña rápida ayuda mucho a un negocio local pequeño como el nuestro.',
                  )}
            </p>
            {buttons}
          </div>
          {featured.length > 0 && (
            <ul className="review-list">
              {featured.map((r, i) => (
                <li key={i} className="card review">
                  <Stars n={r.rating} />
                  <blockquote>{r.text}</blockquote>
                  <p className="muted small">
                    {r.name} · {t('via Google', 'en Google')}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
