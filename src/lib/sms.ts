import { site, type Service, type Promo } from '../site.config'
import type { Lang } from './i18n'

/** Digits-only E.164 for a US number, or null if missing/invalid. */
export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 10) return `+1${digits}`
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`
  return null
}

export const phoneE164 = normalizePhone(site.phone)
export const phoneReady = phoneE164 !== null

if (site.phone && !phoneReady) {
  console.error(
    `[Fusion Repairs] site.phone "${site.phone}" isn't a valid 10-digit US number, so it's hidden.`,
  )
}

export function displayPhone(): string {
  if (!phoneE164) return ''
  const d = phoneE164.slice(2)
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

/**
 * sms: link that opens the Messages app with a draft.
 * "?&body=" works on both iOS and Android.
 */
export function smsHref(body: string): string | null {
  if (!phoneE164) return null
  return `sms:${phoneE164}?&body=${encodeURIComponent(body)}`
}

/* ---------- Email (main booking method) ---------- */
export const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email.trim())

/** mailto: link that opens the visitor's email app with a subject and draft. */
export function mailtoHref(subject: string, body: string): string | null {
  if (!emailReady) return null
  return `mailto:${site.email.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Service text in the chosen language (falls back to English for anything not translated). */
export function svc(s: Service, lang: Lang = 'en') {
  const es = lang === 'es' ? s.es : undefined
  return {
    name: es?.name ?? s.name,
    description: es?.description ?? s.description,
    includes: es?.includes ?? s.includes,
    itemPrices: es?.itemPrices ?? s.itemPrices,
    priceNote: es?.priceNote ?? s.priceNote,
  }
}

export function serviceSubject(s: Service, lang: Lang = 'en'): string {
  const name = svc(s, lang).name
  if (lang === 'es') return s.price === null ? `Cotización: ${name}` : `Reserva: ${name}`
  return s.price === null ? `Quote request: ${name}` : `Booking: ${name}`
}

export function formatPrice(s: Pick<Service, 'price' | 'priceFrom'>, lang: Lang = 'en'): string {
  if (s.price === null) return lang === 'es' ? 'Pide una cotización' : 'Request a quote'
  if (s.priceFrom) return lang === 'es' ? `Desde $${s.price}` : `From $${s.price}`
  return `$${s.price}`
}

export function serviceMessage(s: Service, lang: Lang = 'en'): string {
  const m = (lang === 'es' && s.es?.message) || s.message
  return m.replaceAll('{price}', String(s.price ?? ''))
}

/** Main "book" email draft in the chosen language. */
export function bookDraft(lang: Lang = 'en') {
  return lang === 'es'
    ? { message: site.messages.spanish, subject: site.subjects.spanish }
    : { message: site.messages.default, subject: site.subjects.default }
}

/** "Sell a device" email draft in the chosen language. */
export function buybackDraft(lang: Lang = 'en') {
  return lang === 'es'
    ? { message: site.messages.buybackSpanish, subject: site.subjects.buybackSpanish }
    : { message: site.messages.buyback, subject: site.subjects.buyback }
}

const PAYMENT_ES: Record<string, string> = { Cash: 'Efectivo' }
export function paymentLabel(p: string, lang: Lang = 'en') {
  return lang === 'es' ? (PAYMENT_ES[p] ?? p) : p
}

export function bio(lang: Lang = 'en') {
  const b = site.bio
  return lang === 'es' ? b.es : { headline: b.headline, intro: b.intro, tagline: b.tagline, closing: b.closing }
}

export const visibleServices = site.services.filter((s) => s.visible)

export const featuredService =
  visibleServices.find((s) => s.id === site.featuredServiceId) ?? null

/** Active promo, only if enabled and fully filled in. */
export function activePromo(): Promo | null {
  if (!site.promo.enabled) return null
  const p = site.promo.drafts.find((d) => d.id === site.promo.activeId)
  if (!p) {
    console.warn(`[Fusion Repairs] promo.activeId "${site.promo.activeId}" not found.`)
    return null
  }
  const unfinished = Object.values(p).some((v) => typeof v === 'string' && v.includes('[EDIT'))
  if (unfinished) {
    console.warn(
      `[Fusion Repairs] Promo "${p.id}" still has [EDIT …] placeholders, so the banner is hidden. Fill them in to publish.`,
    )
    return null
  }
  return p
}

export const areaText = site.serviceAreaText
export const areaTextFor = (lang: Lang) => (lang === 'es' ? site.serviceAreaTextEs : site.serviceAreaText)
