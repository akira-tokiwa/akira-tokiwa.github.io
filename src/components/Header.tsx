import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Close, Menu, Moon, Sun } from './Icons'
import { type Lang, profile, ui } from '../data/siteData'

const NAV_IDS = ['about', 'work', 'research', 'writing', 'contact'] as const
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
const LANG_PATH: Record<Lang, string> = { ja: BASE, en: `${BASE}en/` }

function storeTheme(theme: 'light' | 'dark') {
  try {
    localStorage.setItem('portal-theme', theme)
  } catch {
    /* storage unavailable: the choice simply isn't remembered */
  }
}

/** Highlights the section currently under the reading line (40% from the top). */
function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.4
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let next = ''
      if (atBottom) next = 'contact'
      else {
        for (const id of NAV_IDS) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= line) next = id
        }
      }
      setActive((prev) => (prev === next ? prev : next))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

const readDark = () => document.documentElement.dataset.theme === 'dark'
const subscribeTheme = (onChange: () => void) => {
  const mo = new MutationObserver(onChange)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  // Theme is applied to <html> before paint by an inline script; React only mirrors it.
  const dark = useSyncExternalStore(subscribeTheme, readDark, () => false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const wide = window.matchMedia('(min-width: 761px)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark'
    const root = document.documentElement
    root.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0f1522' : '#edefea')
    storeTheme(next)
  }

  const navLinks = NAV_IDS.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      className="nav-link"
      aria-current={active === id ? 'location' : undefined}
      onClick={() => setOpen(false)}
    >
      {ui.nav[id][lang]}
    </a>
  ))

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href="#top" className="wordmark" translate="no">
          {lang === 'ja' ? profile.nameJa : profile.nameEn}
        </a>

        <nav className="nav" aria-label={ui.mainNav[lang]}>
          {navLinks}
        </nav>

        <div className="header-tools">
          <nav className="lang-switch" aria-label={ui.langLabel[lang]}>
            <a href={LANG_PATH.ja} lang="ja" hrefLang="ja" aria-current={lang === 'ja' ? 'page' : undefined}>
              日本語
            </a>
            <a
              href={LANG_PATH.en}
              lang="en"
              hrefLang="en"
              aria-current={lang === 'en' ? 'page' : undefined}
              aria-label="EN — English"
            >
              EN
            </a>
          </nav>
          <button type="button" className="tool-btn" onClick={toggleTheme} aria-pressed={dark} aria-label={ui.darkMode[lang]}>
            <Moon size={16} className="icon-moon" />
            <Sun size={16} className="icon-sun" />
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="tool-btn menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={ui.menu[lang]}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <Close size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className="mobile-nav" hidden={!open} aria-label={ui.mainNav[lang]}>
        {navLinks}
      </nav>
    </header>
  )
}
