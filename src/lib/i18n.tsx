import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'es'

const KEY = 'fusion-repairs-lang'

/** Starting language: ?lang=es in the link, else the visitor's last choice, else English. */
function initialLang(): Lang {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'es' || q === 'en') return q
    const saved = window.localStorage.getItem(KEY)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    /* storage can be unavailable; fall back to English */
  }
  return 'en'
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (en: string, es: string) => string }

const LangCtx = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (en) => en })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const t = (en: string, es: string) => (lang === 'es' ? es : en)
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>
}

/** { lang, setLang, t } — t('English', 'Español') returns the right one. */
export const useLang = () => useContext(LangCtx)

/** Small EN | ES switch for the header. */
export function LangToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label="Language / Idioma">
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en" title="English">
        EN
      </button>
      <button type="button" aria-pressed={lang === 'es'} onClick={() => setLang('es')} lang="es" title="Español">
        ES
      </button>
    </div>
  )
}
