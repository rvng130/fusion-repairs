import { site } from '../site.config'
import { areaTextFor, bio, bookDraft, buybackDraft, displayPhone, paymentLabel, phoneReady } from '../lib/sms'
import { useLang } from '../lib/i18n'
import { Link } from '../lib/router'
import { TextButton } from '../components/TextButton'
import { CopyButton } from '../components/CopyButton'
import { ReviewsSection } from '../components/Reviews'
import { BookingNotes, PageHero, Steps, TeamGrid, BenchGallery, usePageTitle } from './shared'
import { shownPhotos } from '../components/PhotoSlot'

export function HowItWorks() {
  const { t } = useLang()
  usePageTitle(t(`How It Works | ${site.name}`, `Cómo funciona | ${site.name}`))
  return (
    <>
      <PageHero title={t('How it works', 'Cómo funciona')}>
        <p className="lede">
          {t(
            'Everything happens over email, from the first question to the return.',
            'Todo se hace por correo electrónico, desde la primera pregunta hasta la devolución.',
          )}
        </p>
      </PageHero>
      <section className="section tight">
        <div className="wrap">
          <Steps />
          <div className="card privacy">
            <h2>{t("Where's the handoff?", '¿Dónde es la entrega?')}</h2>
            <p className="muted">
              {t(
                `We don't post addresses online. Once you book, we email you the pickup or drop-off details for your appointment in ${site.serviceArea.join(' or ')}.`,
                `No publicamos direcciones en línea. Cuando reserves, te enviamos por correo los detalles de recogida o entrega para tu cita en ${site.serviceArea.join(' o ')}.`,
              )}
            </p>
          </div>
          <div className="cta-row center spaced">
            <TextButton className="btn-lg" />
          </div>
          <BookingNotes center />
        </div>
      </section>
    </>
  )
}

export function About() {
  const { lang, t } = useLang()
  usePageTitle(t(`About | ${site.name}`, `Nosotros | ${site.name}`))
  const b = bio(lang)
  const bench = shownPhotos(site.photos.bench)
  return (
    <>
      <PageHero title={t('About us', 'Sobre nosotros')}>
        <p className="lede">
          {b.headline} {b.intro}
        </p>
        <p className="muted about-more">
          {t(
            `We're ${site.name}, a local two-person business serving ${areaTextFor('en')}. When you email us, you're talking to the people who will actually work on your device.`,
            `Somos ${site.name}, un negocio local de dos personas que atiende ${areaTextFor('es')}. Cuando nos escribes, hablas directamente con las personas que van a trabajar en tu dispositivo.`,
          )}
        </p>
      </PageHero>
      <section className="section tight">
        <div className="wrap">
          <TeamGrid />
        </div>
      </section>
      <section className="tagline" aria-label={t('What we stand for', 'Lo que nos define')}>
        <div className="wrap tagline-row">
          {b.tagline.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>
      {(bench.length > 0 || site.photos.video.src) && (
        <section className="section">
          <div className="wrap">
            <BenchGallery />
          </div>
        </section>
      )}
      <section className="section final-cta">
        <div className="wrap">
          <h2>{b.closing}</h2>
          <div className="cta-row center">
            <TextButton className="btn-lg" />
            <Link to="/services" className="text-link">
              {t('See Services & Pricing', 'Ver servicios y precios')}
            </Link>
          </div>
          <BookingNotes center />
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const { lang, t } = useLang()
  usePageTitle(t(`Contact Us | ${site.name}`, `Contacto | ${site.name}`))
  const draft = bookDraft(lang)
  const sell = buybackDraft(lang)
  return (
    <>
      <PageHero title={t('Email us', 'Escríbenos')}>
        <p className="lede">
          {t(
            'Email is the best way to reach us and the way we book every appointment.',
            'El correo electrónico es la mejor forma de contactarnos y la forma en que reservamos cada cita.',
          )}
        </p>
      </PageHero>
      <section className="section tight">
        <div className="wrap contact-grid">
          <div className="card contact-main">
            <p className="label">{t('Booking email', 'Correo para reservas')}</p>
            <p className="email-address">
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="row">
              <TextButton className="btn-lg" />
              <CopyButton text={site.email} label={t('Copy email', 'Copiar correo')} />
            </div>
            {phoneReady && (
              <>
                <p className="label">{t('Phone', 'Teléfono')}</p>
                <p className="phone-small">
                  <a href={`tel:${displayPhone().replace(/\D/g, '')}`}>{displayPhone()}</a>
                </p>
              </>
            )}
            <p className="muted small">
              {t(
                'Button not opening your email app? Copy the address and the message below into any email.',
                '¿El botón no abre tu correo? Copia la dirección y el mensaje de abajo en cualquier correo.',
              )}
            </p>
            <p className="label">{t('Your message will start like this', 'Tu mensaje empezará así')}</p>
            <blockquote className="draft">{draft.message}</blockquote>
            <CopyButton text={draft.message} label={t('Copy message', 'Copiar mensaje')} />
          </div>

          <div className="stack">
            {site.spanish && lang === 'en' && (
              <div className="card" lang="es">
                <p className="eyebrow">Se habla español</p>
                <h2>¿Prefieres español?</h2>
                <p className="muted">
                  Usa el botón <strong>ES</strong> arriba para ver el sitio en español, o escríbenos directamente.
                </p>
                <div className="row">
                  <TextButton message={site.messages.spanish} subject={site.subjects.spanish} variant="secondary">
                    Enviar correo
                  </TextButton>
                </div>
              </div>
            )}
            <div className="card">
              <p className="eyebrow">{t('Selling a device?', '¿Vendes un dispositivo?')}</p>
              <h2>{t('Electronics buyback', 'Compra de dispositivos electrónicos')}</h2>
              <p className="muted">
                {t(
                  "Email the model, condition, and a few photos. We'll make an offer if we're interested.",
                  'Envíanos el modelo, su estado y algunas fotos. Te hacemos una oferta si nos interesa.',
                )}
              </p>
              <blockquote className="draft">{sell.message}</blockquote>
              <TextButton
                message={sell.message}
                subject={sell.subject}
                variant="secondary"
                ariaLabel={t('Email us about selling a device', 'Escríbenos sobre la venta de un dispositivo')}
              >
                {t('Email about a device', 'Escríbenos sobre un dispositivo')}
              </TextButton>
            </div>
            <ReviewsSection compact />
            <div className="card">
              <p className="label">{t('Service area', 'Área de servicio')}</p>
              <p>
                {t(
                  `Serving ${areaTextFor('en')}, including Norwalk and Stamford. Local pickup and drop-off by appointment. We email you the handoff details after you book.`,
                  `Atendemos ${areaTextFor('es')}, incluidos Norwalk y Stamford. Recogida y entrega local con cita previa. Te enviamos por correo los detalles de la entrega después de reservar.`,
                )}
              </p>
              <p className="label">{t('We accept', 'Aceptamos')}</p>
              <p>{site.payments.map((p) => paymentLabel(p, lang)).join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  const { t } = useLang()
  usePageTitle(t(`Page not found | ${site.name}`, `Página no encontrada | ${site.name}`))
  return (
    <PageHero eyebrow="404" title={t("That page doesn't exist.", 'Esa página no existe.')}>
      <div className="cta-row">
        <Link to="/" className="btn btn-secondary">
          {t('Go home', 'Ir al inicio')}
        </Link>
        <TextButton />
      </div>
    </PageHero>
  )
}
