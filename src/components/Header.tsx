import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { type Lang, siteData } from '../data/siteData'

export type Theme = 'light' | 'dark'

interface HeaderProps {
  lang: Lang
  theme: Theme
  activeId: string
  onChangeLang: (lang: Lang) => void
  onToggleTheme: () => void
}

export function Header({ lang, theme, activeId, onChangeLang, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const nav = siteData.ui.nav
  const items = [
    { id: 'about', label: nav.about[lang] },
    { id: 'experience', label: nav.experience[lang] },
    { id: 'research', label: nav.research[lang] },
    { id: 'writing', label: nav.writing[lang] },
    { id: 'contact', label: nav.contact[lang] },
  ]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">{siteData.profile.initials}</span>
          <span className="brand-text">
            <span className="brand-name">{siteData.profile.nameEn}</span>
            <span className="brand-sub">{siteData.profile.nameJa}</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
              aria-current={activeId === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="seg" role="group" aria-label="Language">
            {(['ja', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                className={`seg-btn ${lang === l ? 'is-active' : ''}`}
                aria-pressed={lang === l}
                onClick={() => onChangeLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${open ? 'is-open' : ''}`} aria-label="Mobile">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="nav-link" onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
