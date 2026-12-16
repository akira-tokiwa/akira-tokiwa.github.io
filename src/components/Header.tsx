import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { type Lang, siteData } from '../data/siteData'

interface HeaderProps {
  lang: Lang
  onChangeLang: (lang: Lang) => void
}

export function Header({ lang, onChangeLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { href: '#about', label: siteData.nav.about[lang] },
    { href: '#publications', label: siteData.nav.publications[lang] },
    { href: '#projects', label: siteData.nav.projects[lang] },
    { href: '#writing', label: siteData.nav.writing[lang] },
    { href: '#links', label: siteData.nav.links[lang] },
  ]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">{siteData.profile.monogram}</span>
          <span className="brand-name">
            {lang === 'ja' ? siteData.profile.nameJa : siteData.profile.nameEn}
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === 'ja' ? 'active' : ''}`}
              onClick={() => onChangeLang('ja')}
              aria-pressed={lang === 'ja'}
            >
              JA
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Mobile">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
