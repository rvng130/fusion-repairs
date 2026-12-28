import { site } from '../site.config'
import {
  bio,
  buybackDraft,
  featuredService,
  formatPrice,
  serviceMessage,
  serviceSubject,
  svc,
  visibleServices,
} from '../lib/sms'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { TextButton } from '../components/TextButton'
import { PhotoSlot, shownPhotos } from '../components/PhotoSlot'
import { IconArrow } from '../components/icons'
import { YouTubeSection } from '../components/YouTube'
import { ReviewsSection } from '../components/Reviews'
import { BookingNotes, ServingLine, Steps, TeamGrid, BenchGallery, usePageTitle } from './shared'

export function Home() {
  const { lang, t } = useLang()
  usePageTitle(
    t(
      `${site.name} | PC repair & tech support in Fairfield County, ${site.state}`,
      `${site.name} | Reparación de computadoras y soporte técnico en el condado de Fairfield, ${site.state}`,
    ),
  )
  const b = bio(lang)
  const offer = featuredService
  const builds = shownPhotos(site.photos.builds)
  const bench = shownPhotos(site.photos.bench)
  const buildService = visibleServices.find((s) => s.id === 'upgrades-builds')
  const sell = buybackDraft(lang)
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <ServingLine />
            </p>
            <h1>{b.headline}</h1>
            <p className="lede">{b.intro}</p>
            <div className="hero-photo-mobile">
              <PhotoSlot photo={site.photos.hero} placeholder="Hero photo: a PC open on your bench" ratio="4 / 3" priority />
            </div>
            <div className="cta-row">
              <TextButton className="btn-lg hero-book" />
              <Link to="/services" className="text-link">
                {t('See Services & Pricing', 'Ver servicios y precios')} <IconArrow size={18} />
              </Link>
            </div>
            <BookingNotes />
          </div>
          <div className="hero-photo-side">
            <PhotoSlot photo={site.photos.hero} placeholder="Hero photo: a PC open on your bench" ratio="4 / 5" priority />
          </div>
        </div>
      </section>

      <section className="tagline" aria-label={t('What we stand for', 'Lo que nos define')}>
        <div className="wrap tagline-row">
          {b.tagline.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="svc-title">
        <div className="wrap split">
          <div className="split-head">
            <h2 id="svc-title">{t('Our services', 'Nuestros servicios')}</h2>
            <p className="muted">
              {t(
                "Email us the model and the problem. We'll quote it before any work starts.",
                'Envíanos el modelo y el problema. Te damos el precio antes de empezar cualquier trabajo.',
              )}
            </p>
            <Link to="/services" className="text-link">
              {t('Services & Pricing', 'Servicios y precios')} <IconArrow size={18} />
            </Link>
          </div>
          <ul className="price-list">
            {visibleServices.map((s) => (
              <li key={s.id}>
                <Link to={`/services#${s.id}`}>
                  <span>{svc(s, lang).name}</span>
                  <span className={s.price === null ? 'quote' : 'price'}>{formatPrice(s, lang)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {offer && (
        <section className="section flush" aria-labelledby="offer-title">
          <div className="wrap">
            <div className="offer">
              <p className="offer-price">{formatPrice(offer, lang)}</p>
              <div>
                <h2 id="offer-title">{svc(offer, lang).name}</h2>
                <p className="muted">{svc(offer, lang).description}</p>
                <div className="cta-row">
                  <TextButton
                    message={serviceMessage(offer, lang)}
                    subject={serviceSubject(offer, lang)}
                    ariaLabel={t(`Email us to book ${offer.name}`, `Escríbenos para reservar: ${svc(offer, lang).name}`)}
                  >
                    {t('Book a cleaning', 'Reservar limpieza')}
                  </TextButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {builds.length > 0 && (
        <section className="section" aria-labelledby="builds-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="builds-title">{t("PCs we've built", 'Computadoras que hemos armado')}</h2>
              <TextButton
                message={buildService ? serviceMessage(buildService, lang) : undefined}
                subject={t('Custom PC build', 'PC personalizada')}
                variant="secondary"
              >
                {t('Ask about a build', 'Pregunta por una PC personalizada')}
              </TextButton>
            </div>
            <div className="gallery">
              {builds.map((p, i) => (
                <PhotoSlot key={i} photo={p} placeholder={`Build photo ${i + 1}`} ratio="1 / 1" />
              ))}
            </div>
          </div>
        </section>
      )}

      <YouTubeSection />

      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="how-title">{t('How booking works', 'Cómo reservar')}</h2>
            <Link to="/how-it-works" className="text-link">
              {t('The details', 'Ver detalles')} <IconArrow size={18} />
            </Link>
          </div>
          <Steps />
        </div>
      </section>

      <section className="section" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="team-title">{t("Who you'll be working with", 'Con quién vas a trabajar')}</h2>
            <Link to="/about" className="text-link">
              {t('About us', 'Sobre nosotros')} <IconArrow size={18} />
            </Link>
          </div>
          <TeamGrid />
        </div>
      </section>

      {(bench.length > 0 || site.photos.video.src) && (
        <section className="section" aria-labelledby="bench-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="bench-title">{t('On the bench', 'En el taller')}</h2>
            </div>
            <BenchGallery />
          </div>
        </section>
      )}

      <ReviewsSection />

      <section className="section" aria-labelledby="sell-title">
        <div className="wrap">
          <div className="sell">
            <div>
              <h2 id="sell-title">{t('Sell your electronics', 'Vende tus dispositivos electrónicos')}</h2>
              <p className="muted">
                {t(
                  "Have a console, PC, phone, or other device you don't use anymore? Email us the model, its condition, and a few photos. We'll take a look and make an offer if we're interested.",
                  '¿Tienes una consola, computadora, teléfono u otro dispositivo que ya no usas? Envíanos el modelo, su estado y algunas fotos. Lo revisamos y te hacemos una oferta si nos interesa.',
                )}
              </p>
            </div>
            <TextButton
              message={sell.message}
              subject={sell.subject}
              variant="secondary"
              ariaLabel={t('Email us about selling a device', 'Escríbenos sobre la venta de un dispositivo')}
            >
              {t('Email us about a device', 'Escríbenos sobre un dispositivo')}
            </TextButton>
          </div>
        </div>
      </section>

      <section className="section final-cta">
        <div className="wrap">
          <h2>{b.closing}</h2>
          <div className="cta-row center">
            <TextButton className="btn-lg" />
          </div>
          <BookingNotes center />
        </div>
      </section>
    </>
  )
}
