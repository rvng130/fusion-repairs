import { useEffect, useRef, useState, type ReactNode } from 'react'
import { site } from '../site.config'
import { activePromo, areaTextFor, bio, emailReady, paymentLabel } from '../lib/sms'
import { LangToggle, useLang } from '../lib/i18n'
import { Link, useRouter } from '../lib/router'
import { TextButton } from './TextButton'
import { IconClose, IconMenu, Mark } from './icons'

export const NAV = [
  { to: '/', label: 'Home', es: 'Inicio' },
  { to: '/services', label: 'Services & Pricing', es: 'Servicios y precios' },
  { to: '/how-it-works', label: 'How It Works', es: 'Cómo funciona' },
  { to: '/about', label: 'About', es: 'Nosotros' },
  { to: '/contact', label: 'Contact Us', es: 'Contacto' },
]

function SetupStrip() {
  if (emailReady) return null
  return (
    <div className="setup-strip" role="note">
      <strong>Preview mode:</strong> the booking email isn't set, so booking buttons show a preview. Add it in{' '}
      <code>src/site.config.ts</code>.
    </div>
  )
}

function PromoBanner() {
  const promo = activePromo()
  if (!promo) return null
  const fine = [promo.eligibility, promo.idVerification, promo.ends].filter(Boolean).join(' · ')
  return (
    <aside className="promo" aria-label="Current offer">
      <div className="wrap promo-inner">
        <div>
          <strong>{promo.title}</strong> <span>{promo.details}</span>
          {fine && <small className="promo-fine">{fine}</small>}
        </div>
        <TextButton message={promo.message} subject={`Offer: ${promo.title}`} variant="ghost" ariaLabel={`Email us about: ${promo.title}`}>
          Claim by email
        </TextButton>
      </div>
    </aside>
  )
}

function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const { loc } = useRouter()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu on route change
  useEffect(() => setOpen(false), [loc.path])

  // Escape to close, lock scroll, move focus into menu
  useEffect(() => {
    if (!open) return
    document.body.classList.add('no-scroll')
    menuRef.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      // Keep Tab inside the open menu
      if (e.key === 'Tab' && menuRef.current) {
        const items = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>('a, button')].filter(
          Boolean,
        ) as HTMLElement[]
        const i = items.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          items[items.length - 1].focus()
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault()
          items[0].focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link to="/" className="logo" aria-label={t(`${site.name} home`, `${site.name} inicio`)}>
          <Mark />
          <span>{site.name}</span>
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {NAV.slice(1).map((n) => (
            <Link key={n.to} to={n.to}>
              {t(n.label, n.es)}
            </Link>
          ))}
        </nav>
        {site.spanish && <LangToggle />}
        <div className="header-cta">
          <TextButton />
        </div>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose /> : <IconMenu />}
          <span className="sr-only">{open ? t('Close menu', 'Cerrar menú') : t('Open menu', 'Abrir menú')}</span>
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" data-open={open} inert={!open} aria-hidden={!open}>
        <div className="mobile-menu-clip">
          <div ref={menuRef} className="mobile-menu-inner">
            <nav aria-label="Mobile">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to}>
                  {t(n.label, n.es)}
                </Link>
              ))}
            </nav>
            <TextButton className="btn-block" />
          </div>
        </div>
      </div>
    </header>
  )
}

function MobileBar() {
  return (
    <div className="mobile-bar">
      <TextButton className="btn-block" />
    </div>
  )
}

function Footer() {
  const { lang, t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="logo">
            <Mark />
            <span>{site.name}</span>
          </Link>
          <p className="muted footer-blurb">
            <span className="footer-extra">
              {bio(lang).headline}
              <br />
            </span>
            {t(
              `Serving ${areaTextFor('en')}, including Norwalk & Stamford.`,
              `Atendemos ${areaTextFor('es')}, incluidos Norwalk y Stamford.`,
            )}
            <span className="footer-extra">
              <br />
              {t('Local pickup and drop-off by appointment.', 'Recogida y entrega local con cita previa.')}
              {site.spanish && (
                <>
                  <br />
                  {lang === 'es' ? 'Hablamos español e inglés.' : <span lang="es">Se habla español.</span>}
                </>
              )}
            </span>
          </p>
        </div>
        <nav aria-label="Footer">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>
              {t(n.label, n.es)}
            </Link>
          ))}
        </nav>
        <div>
          <p className="label">{t('Email', 'Correo')}</p>
          <p>
            <a href={`mailto:${site.email}`} className="footer-email">
              {site.email}
            </a>
          </p>
          <p className="label">{t('We accept', 'Aceptamos')}</p>
          <p>{site.payments.map((p) => paymentLabel(p, lang)).join(' · ')}</p>
          <TextButton variant="secondary" />
        </div>
      </div>
      <div className="wrap footer-base">
        <span>
          © {site.name}
        </span>
        <span className="footer-extra">{bio(lang).tagline.join(' ')}</span>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useLang()
  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault() // don't touch the URL (matters for hash routing)
          document.getElementById('main')?.focus()
        }}
      >
        {t('Skip to content', 'Saltar al contenido')}
      </a>
      <SetupStrip />
      <PromoBanner />
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
