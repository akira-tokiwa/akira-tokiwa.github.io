import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  Bot,
  Building2,
  Check,
  Copy,
  Crosshair,
  GraduationCap,
  Mail,
  MapPin,
  Mic,
  Printer,
} from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Header, type Theme } from './components/Header'
import {
  GitHubIcon,
  LinkedInIcon,
  OrcidIcon,
  ScholarIcon,
  XIcon,
  ZennIcon,
} from './components/Icons'
import { type Field, type Lang, type SocialLink, type Strength, siteData } from './data/siteData'

const CURRENT_YEAR = new Date().getFullYear()
const SECTION_IDS = ['about', 'experience', 'research', 'writing', 'contact']

const socialIcon: Record<SocialLink['id'], ReactNode> = {
  github: <GitHubIcon size={18} />,
  linkedin: <LinkedInIcon size={18} />,
  x: <XIcon size={16} />,
  zenn: <ZennIcon size={16} />,
  orcid: <OrcidIcon size={18} />,
  scholar: <ScholarIcon size={17} />,
}

const strengthIcon: Record<Strength['icon'], ReactNode> = {
  bot: <Bot size={20} />,
  atom: <Atom size={20} />,
  mic: <Mic size={20} />,
}

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ja'
  const saved = window.localStorage.getItem('portal-lang')
  if (saved === 'ja' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('ja') ? 'ja' : 'en'
}

function readInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function SectionHead({ eyebrow, title, index }: { eyebrow: string; title: string; index: string }) {
  return (
    <div className="section-head reveal">
      <div className="eyebrow">
        <span className="eyebrow-index">{index}</span>
        <span className="eyebrow-line" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="section-title">{title}</h2>
    </div>
  )
}

export function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang)
  const [theme, setTheme] = useState<Theme>(readInitialTheme)
  const [activeId, setActiveId] = useState('')
  const [pubFilter, setPubFilter] = useState<'all' | Field>('all')
  const [copied, setCopied] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  const { profile, ui } = siteData

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('portal-lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portal-theme', theme)
  }, [theme])

  // Scroll progress bar (no re-render)
  useEffect(() => {
    const onScroll = () => {
      const el = progressRef.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      el.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Reveal-on-scroll
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  // Active nav section
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const pubs =
    pubFilter === 'all'
      ? siteData.publications
      : siteData.publications.filter((p) => p.field === pubFilter)

  const pubFilters: { key: 'all' | Field; label: string; count: number }[] = [
    { key: 'all', label: ui.filterAll[lang], count: siteData.publications.length },
    {
      key: 'robotics',
      label: ui.filterRobotics[lang],
      count: siteData.publications.filter((p) => p.field === 'robotics').length,
    },
    {
      key: 'astrophysics',
      label: ui.filterAstro[lang],
      count: siteData.publications.filter((p) => p.field === 'astrophysics').length,
    },
  ]

  const primaryName = lang === 'ja' ? profile.nameJa : profile.nameEn
  const secondaryName = lang === 'ja' ? profile.nameEn : profile.nameJa

  return (
    <div id="top" className="page">
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header
        lang={lang}
        theme={theme}
        activeId={activeId}
        onChangeLang={setLang}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main">
        {/* ───────── HERO ───────── */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-grid" />
            <div className="hero-glow hero-glow-a" />
            <div className="hero-glow hero-glow-b" />
          </div>

          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="pill reveal">
                <span className="pill-dot" aria-hidden="true" />
                <span>{profile.eyebrow[lang]}</span>
                <span className="pill-sep" aria-hidden="true" />
                <span className="pill-muted">GMO AIR</span>
              </div>

              <h1 className="hero-title reveal">
                <span className="hero-title-pre">{profile.headline.pre[lang]}</span>
                <span className="hero-title-accent">{profile.headline.accent[lang]}</span>
              </h1>

              <p className="hero-lead reveal">{profile.lead[lang]}</p>

              <div className="hero-cta reveal">
                <a href="#contact" className="btn btn-primary">
                  <Mail size={16} />
                  <span>{ui.ctaContact[lang]}</span>
                </a>
                <a href="#research" className="btn btn-ghost">
                  <span>{ui.ctaResearch[lang]}</span>
                  <ArrowRight size={16} />
                </a>
                <button type="button" className="btn btn-text" onClick={() => window.print()}>
                  <Printer size={15} />
                  <span>{ui.ctaPrint[lang]}</span>
                </button>
              </div>
            </div>

            <aside className="id-card reveal" aria-label="Profile summary">
              <div className="id-card-orbit" aria-hidden="true">
                <span className="orbit orbit-1" />
                <span className="orbit orbit-2" />
                <span className="orbit-dot" />
              </div>

              <div className="id-card-head">
                <div className="avatar" aria-hidden="true">
                  <span>{profile.initials}</span>
                </div>
                <div>
                  <div className="id-name">{primaryName}</div>
                  <div className="id-name-sub">
                    {secondaryName}
                    {lang === 'ja' && <span className="id-kana"> · {profile.nameKana}</span>}
                  </div>
                </div>
              </div>

              <div className="id-title">{profile.title[lang]}</div>

              <dl className="id-list">
                <div className="id-row">
                  <dt>
                    <Building2 size={14} />
                    {ui.cardCurrent[lang]}
                  </dt>
                  <dd>{profile.affiliation[lang]}</dd>
                </div>
                <div className="id-row">
                  <dt>
                    <Crosshair size={14} />
                    {ui.cardFocus[lang]}
                  </dt>
                  <dd>{profile.focus[lang]}</dd>
                </div>
                <div className="id-row">
                  <dt>
                    <GraduationCap size={14} />
                    {ui.cardDegree[lang]}
                  </dt>
                  <dd>{profile.degree[lang]}</dd>
                </div>
                <div className="id-row">
                  <dt>
                    <MapPin size={14} />
                    {ui.cardBase[lang]}
                  </dt>
                  <dd>{profile.location[lang]}</dd>
                </div>
              </dl>

              <div className="id-socials">
                {siteData.links.map((l) => (
                  <a
                    key={l.id}
                    href={l.url}
                    target="_blank"
                    rel="noreferrer"
                    className="id-social"
                    aria-label={l.label}
                    title={l.label}
                  >
                    {socialIcon[l.id]}
                  </a>
                ))}
              </div>
            </aside>
          </div>

          <div className="container">
            <ul className="stats reveal">
              {siteData.stats.map((s) => (
                <li key={s.label.en} className="stat">
                  <div className="stat-value">
                    {s.value}
                    {s.suffix && <span className="stat-suffix">{s.suffix}</span>}
                  </div>
                  <div className="stat-label">{s.label[lang]}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── ABOUT ───────── */}
        <section id="about" className="section">
          <div className="container">
            <SectionHead index="01" eyebrow={ui.aboutEyebrow[lang]} title={siteData.story.title[lang]} />

            <div className="story">
              <div className="story-text reveal">
                {siteData.story.paragraphs[lang].map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="bridge reveal" aria-label="Transferable skills">
                <div className="bridge-card">
                  <div className="bridge-label">
                    <Atom size={15} />
                    {siteData.story.from.label[lang]}
                  </div>
                  <ul>
                    {siteData.story.from.items[lang].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div className="bridge-arrow" aria-hidden="true">
                  <span className="bridge-line" />
                  <ArrowRight size={16} />
                </div>
                <div className="bridge-card bridge-card-accent">
                  <div className="bridge-label">
                    <Bot size={15} />
                    {siteData.story.to.label[lang]}
                  </div>
                  <ul>
                    {siteData.story.to.items[lang].map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="subhead reveal">
              <span className="eyebrow-index">—</span>
              <h3>{ui.strengthsTitle[lang]}</h3>
            </div>
            <div className="strengths">
              {siteData.strengths.map((s, i) => (
                <article key={s.title.en} className="strength reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="strength-icon">{strengthIcon[s.icon]}</div>
                  <h4 className="strength-title">{s.title[lang]}</h4>
                  <p className="strength-body">{s.body[lang]}</p>
                  <ul className="strength-points">
                    {s.points.map((pt) => (
                      <li key={pt.en}>
                        <Check size={14} />
                        {pt[lang]}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── EXPERIENCE ───────── */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <SectionHead index="02" eyebrow={ui.expEyebrow[lang]} title={ui.expTitle[lang]} />

            <ol className="timeline">
              {siteData.timeline.map((t) => (
                <li key={t.period} className={`tl-item reveal ${t.current ? 'is-current' : ''}`}>
                  <div className="tl-marker" aria-hidden="true" />
                  <div className="tl-period">
                    {t.period}
                    {t.current && <span className="tl-now">NOW</span>}
                  </div>
                  <div className="tl-body">
                    <h3 className="tl-role">{t.role[lang]}</h3>
                    <div className="tl-org">{t.organization[lang]}</div>
                    <p className="tl-summary">{t.summary[lang]}</p>
                    <div className="chips">
                      {t.tags.map((tag) => (
                        <span key={tag} className="chip chip-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>

            <div className="subhead reveal">
              <span className="eyebrow-index">—</span>
              <h3>{ui.skillsTitle[lang]}</h3>
            </div>
            <div className="skills">
              {siteData.skills.map((g) => (
                <div key={g.category.en} className="skill-group reveal">
                  <div className="skill-cat">{g.category[lang]}</div>
                  <div className="chips">
                    {g.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── RESEARCH ───────── */}
        <section id="research" className="section">
          <div className="container">
            <div className="section-head-row">
              <SectionHead index="03" eyebrow={ui.researchEyebrow[lang]} title={ui.researchTitle[lang]} />
              <div className="filters reveal" role="tablist" aria-label="Filter publications">
                {pubFilters.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    role="tab"
                    aria-selected={pubFilter === f.key}
                    className={`filter ${pubFilter === f.key ? 'is-active' : ''}`}
                    onClick={() => setPubFilter(f.key)}
                  >
                    {f.label}
                    <span className="filter-count">{f.count}</span>
                  </button>
                ))}
              </div>
            </div>

            <ol className="pubs reveal">
              {pubs.map((p) => (
                <li key={p.id} className="pub">
                  <div className="pub-year">{p.year}</div>
                  <div className="pub-main">
                    <div className="pub-tags">
                      <span className={`tag ${p.role === 'first' ? 'tag-accent' : ''}`}>
                        {p.role === 'first' ? ui.firstAuthor[lang] : ui.coAuthor[lang]}
                      </span>
                      <span className="tag tag-outline">
                        {p.kind === 'journal' ? ui.journal[lang] : ui.conference[lang]}
                      </span>
                      <span className="pub-venue">{p.venue}</span>
                    </div>
                    <h3 className="pub-title">
                      {p.url ? (
                        <a href={p.url} target="_blank" rel="noreferrer" className="pub-link">
                          {p.title[lang]}
                          <ArrowUpRight size={15} className="pub-link-icon" />
                        </a>
                      ) : (
                        p.title[lang]
                      )}
                    </h3>
                    {p.note && <p className="pub-note">{p.note[lang]}</p>}
                  </div>
                </li>
              ))}
            </ol>

            <div className="subhead reveal">
              <span className="eyebrow-index">—</span>
              <h3>{ui.reposTitle[lang]}</h3>
            </div>
            <div className="repos">
              {siteData.repos.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="repo reveal">
                  <div className="repo-head">
                    <GitHubIcon size={16} />
                    <span className="repo-owner">atokiwa-tech /</span>
                    <ArrowUpRight size={15} className="repo-arrow" />
                  </div>
                  <div className="repo-name">{r.name}</div>
                  <p className="repo-desc">{r.description[lang]}</p>
                  <div className="repo-lang">
                    <span className={`lang-dot lang-${r.language.split(' ')[0].toLowerCase()}`} />
                    {r.language}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── WRITING ───────── */}
        <section id="writing" className="section section-alt">
          <div className="container">
            <SectionHead index="04" eyebrow={ui.writingEyebrow[lang]} title={ui.writingTitle[lang]} />
            <div className="posts">
              {siteData.posts.map((p) => {
                const inner = (
                  <>
                    <div className="post-meta">
                      <span className="post-source">{p.source}</span>
                      <span className="post-date">{p.date}</span>
                    </div>
                    <h3 className="post-title">{p.title[lang]}</h3>
                    <p className="post-summary">{p.summary[lang]}</p>
                    {p.url && (
                      <span className="post-more">
                        Read <ArrowUpRight size={14} />
                      </span>
                    )}
                  </>
                )
                return p.url ? (
                  <a key={p.id} href={p.url} target="_blank" rel="noreferrer" className="post post-link reveal">
                    {inner}
                  </a>
                ) : (
                  <article key={p.id} className="post reveal">
                    {inner}
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <section id="contact" className="section contact">
          <div className="container">
            <div className="contact-card reveal">
              <div className="contact-bg" aria-hidden="true" />
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-index">05</span>
                <span className="eyebrow-line" aria-hidden="true" />
                <span>{ui.contactEyebrow[lang]}</span>
              </div>
              <h2 className="contact-title">{ui.contactTitle[lang]}</h2>
              <p className="contact-body">{ui.contactBody[lang]}</p>

              <div className="contact-email">
                <a href={`mailto:${profile.email}`} className="btn btn-light">
                  <Mail size={16} />
                  <span>{ui.sendEmail[lang]}</span>
                </a>
                <button type="button" className="email-chip" onClick={copyEmail}>
                  <span className="email-text">{profile.email}</span>
                  <span className="email-action">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? ui.copied[lang] : ui.copyEmail[lang]}
                  </span>
                </button>
              </div>

              <div className="contact-links">
                {siteData.links.map((l) => (
                  <a key={l.id} href={l.url} target="_blank" rel="noreferrer" className="contact-link">
                    <span className="contact-link-icon">{socialIcon[l.id]}</span>
                    <span className="contact-link-text">
                      <span className="contact-link-label">{l.label}</span>
                      <span className="contact-link-handle">{l.handle}</span>
                    </span>
                    <ArrowUpRight size={15} className="contact-link-arrow" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {CURRENT_YEAR} {profile.nameEn} · {profile.nameJa}
          </span>
          <a href="#top" className="footer-top">
            <ArrowUp size={14} />
            {ui.backToTop[lang]}
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
