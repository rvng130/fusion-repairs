import { useEffect } from 'react'
import { site } from '../site.config'
import { areaTextFor } from '../lib/sms'
import { useLang } from '../lib/i18n'
import { PhotoSlot, shownPhotos } from '../components/PhotoSlot'
import { EmailLine } from '../components/EmailLine'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}

export function BookingNotes({ center = false }: { center?: boolean }) {
  const { lang, t } = useLang()
  return (
    <>
      <ul className={`notes ${center ? 'center' : ''}`}>
        <li>{t('Local pickup and drop-off available by appointment', 'Recogida y entrega local con cita previa')}</li>
        {site.spanish && (lang === 'es' ? <li>Hablamos español e inglés</li> : <li lang="es">Se habla español</li>)}
      </ul>
      <EmailLine center={center} />
    </>
  )
}

const towns = site.serviceArea.join(' or ')
const townsEs = site.serviceArea.join(' o ')

export const STEPS = [
  {
    title: ['Email us', 'Escríbenos'],
    body: [
      "Send the device model and describe what's going on. Photos help.",
      'Envíanos el modelo del dispositivo y cuéntanos qué pasa. Las fotos ayudan.',
    ],
  },
  {
    title: ['We confirm the price', 'Confirmamos el precio'],
    body: [
      'We confirm pricing, or explain what we need to diagnose first.',
      'Te confirmamos el precio o te explicamos qué necesitamos diagnosticar primero.',
    ],
  },
  {
    title: ['Pickup or drop-off', 'Recogida o entrega'],
    body: [
      `If you approve, we arrange local pickup or drop-off by appointment in ${towns}.`,
      `Si estás de acuerdo, coordinamos la recogida o entrega local con cita en ${townsEs}.`,
    ],
  },
  {
    title: ['Done & returned', 'Listo y devuelto'],
    body: [
      'We update you when the work is done and arrange the return.',
      'Te avisamos cuando el trabajo esté listo y coordinamos la devolución.',
    ],
  },
]

export function Steps({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang()
  const i18n = lang === 'es' ? 1 : 0
  return (
    <ol className={`steps ${compact ? 'compact' : ''}`}>
      {STEPS.map((s, i) => (
        <li key={s.title[0]}>
          <span className="step-num" aria-hidden>
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3>{s.title[i18n]}</h3>
          <p className="muted">{s.body[i18n]}</p>
        </li>
      ))}
    </ol>
  )
}

export function ServingLine() {
  const { t } = useLang()
  return <>{t(`Serving ${areaTextFor('en')}`, `Atendemos ${areaTextFor('es')}`)}</>
}

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">{eyebrow ?? <ServingLine />}</p>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}

export function TeamGrid() {
  return (
    <ul className="team">
      {site.team.map((m) => (
        <li key={m.name} className="member">
          <PhotoSlot
            photo={{ src: m.photo, alt: m.name }}
            placeholder={`Photo of ${m.name.split(' ')[0]}`}
            ratio="4 / 5"
            showCaption={false}
          />
          <h3>{m.name}</h3>
          {m.role && <p className="muted">{m.role}</p>}
        </li>
      ))}
    </ul>
  )
}

/** Muted looping clip. Paused (with controls) for people who prefer reduced motion. */
export function LoopVideo() {
  const { t } = useLang()
  const v = site.photos.video
  if (!v.src) return null
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return (
    <figure className="photo video">
      <div className="photo-frame" style={{ aspectRatio: '4 / 5' }}>
        <video
          src={v.src}
          poster={v.poster}
          muted
          loop
          playsInline
          autoPlay={!reduce}
          controls={reduce}
          preload="metadata"
          aria-label={t(v.label, v.labelEs)}
        />
      </div>
    </figure>
  )
}

/** Big looping video on the left, bench photos beside it (stacks on phones). */
export function BenchGallery() {
  const bench = shownPhotos(site.photos.bench)
  const hasVideo = !!site.photos.video.src
  return (
    <div className={`bench ${hasVideo ? '' : 'no-video'}`}>
      {hasVideo && <LoopVideo />}
      {bench.length > 0 && (
        <div className="bench-photos">
          {bench.map((p, i) => (
            <PhotoSlot key={i} photo={p} placeholder="Tech photo" ratio="auto" />
          ))}
        </div>
      )}
    </div>
  )
}
