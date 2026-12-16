import { site } from '../site.config'
import { bio, formatPrice, paymentLabel, serviceMessage, serviceSubject, svc, visibleServices } from '../lib/sms'
import { useLang } from '../lib/i18n'
import { TextButton } from '../components/TextButton'
import { BookingNotes, PageHero, usePageTitle } from './shared'

export function Services() {
  const { lang, t } = useLang()
  usePageTitle(t(`Services & Pricing | ${site.name}`, `Servicios y precios | ${site.name}`))
  return (
    <>
      <PageHero title={t('Services & Pricing', 'Servicios y precios')}>
        <p className="lede">{bio(lang).intro}</p>
        <p className="muted about-more">
          {t(
            "Flat prices where we can. For everything else, email us the model and the problem and we'll quote it before any work starts. Not sure which one you need? Email us anyway.",
            'Precios fijos cuando es posible. Para todo lo demás, envíanos el modelo y el problema y te damos el precio antes de empezar. ¿No sabes cuál necesitas? Escríbenos de todos modos.',
          )}
        </p>
        <BookingNotes />
      </PageHero>

      <section className="section tight">
        <div className="wrap">
          <ul className="service-list">
            {visibleServices.map((s, i) => {
              const x = svc(s, lang)
              return (
                <li key={s.id} id={s.id} className="service">
                  <span className="service-num" aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="service-body">
                    <h2>{x.name}</h2>
                    <p className="muted">{x.description}</p>
                    {x.includes && x.includes.length > 0 && (
                      <ul className="includes">
                        {x.includes.map((item, j) => (
                          <li key={item}>
                            <span>{item}</span>
                            {x.itemPrices?.[j] && <span className="item-price">{x.itemPrices[j]}</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <p className={s.price === null ? 'quote' : 'price big'}>
                    {formatPrice(s, lang)}
                    {x.priceNote && <small> · {x.priceNote}</small>}
                  </p>
                  <TextButton
                    message={serviceMessage(s, lang)}
                    subject={serviceSubject(s, lang)}
                    variant={s.price === null ? 'secondary' : 'primary'}
                    ariaLabel={t(`Email us about ${x.name}`, `Escríbenos sobre: ${x.name}`)}
                  >
                    {s.price === null
                      ? t('Email for a quote', 'Pide una cotización')
                      : t('Email to book', 'Reserva por correo')}
                  </TextButton>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="pay-title">
        <div className="wrap">
          <div className="pay">
            <h2 id="pay-title">{t('We accept', 'Aceptamos')}</h2>
            <ul className="chips" aria-label={t('Accepted payment methods', 'Formas de pago aceptadas')}>
              {site.payments.map((p) => (
                <li key={p}>{paymentLabel(p, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
