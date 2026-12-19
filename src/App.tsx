import { lazy, Suspense, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Header } from './components/Header'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitHubIcon,
  LinkedInIcon,
  Mail,
  OrcidIcon,
  Pause,
  Play,
  ScholarIcon,
  XIcon,
  ZennIcon,
} from './components/Icons'
import { PointLightWalker } from './components/PointLightWalker'
import type { MujocoG1Handle } from './components/MujocoG1Viewer'
import type { GaitMode } from './data/g1Simulation'
import {
  about,
  type Field,
  type Lang,
  links,
  posts,
  profile,
  publications,
  repos,
  SITE_URL,
  type SocialLink,
  timeline,
  ui,
} from './data/siteData'

type FieldFilter = 'all' | Field

const linkIcon: Record<SocialLink['id'], ReactNode> = {
  github: <GitHubIcon size={16} />,
  linkedin: <LinkedInIcon size={16} />,
  x: <XIcon size={14} />,
  zenn: <ZennIcon size={14} />,
  orcid: <OrcidIcon size={16} />,
  scholar: <ScholarIcon size={15} />,
}

const PUB_COUNTS: Record<FieldFilter, number> = { all: publications.length, robotics: 0, astrophysics: 0 }
for (const p of publications) PUB_COUNTS[p.field]++

const MONTH_FORMAT: Record<Lang, Intl.DateTimeFormat> = {
  ja: new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' }),
}
const formatMonth = (month: string, lang: Lang) => MONTH_FORMAT[lang].format(new Date(`${month}-01T00:00:00Z`))

const SITE_HOST = SITE_URL.replace(/^https:\/\//, '').replace(/\/$/, '')
const BASE = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`

const loadMujocoViewer = () => import('./components/MujocoG1Viewer')
const LazyMujocoG1Viewer = lazy(loadMujocoViewer)

/** External link that tells assistive tech it opens a new tab. */
function ExternalLink({ href, lang, className, rel, children }: {
  href: string
  lang: Lang
  className?: string
  rel?: string
  children: ReactNode
}) {
  return (
    <a href={href} target="_blank" rel={rel ?? 'noreferrer'} className={className}>
      {children}
      <span className="visually-hidden">{ui.newTab[lang]}</span>
    </a>
  )
}

const SIM_EVENT = 'simmodechange'
const readSimMode = (): 'stars' | 'mujoco' =>
  new URLSearchParams(window.location.search).get('sim') === 'mujoco' ? 'mujoco' : 'stars'
const subscribeSimMode = (onChange: () => void) => {
  window.addEventListener(SIM_EVENT, onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    window.removeEventListener(SIM_EVENT, onChange)
    window.removeEventListener('popstate', onChange)
  }
}

function HeroFigure({ lang }: { lang: Lang }) {
  const mode = useSyncExternalStore(subscribeSimMode, readSimMode, () => 'stars' as const)
  const [showBones, setShowBones] = useState(false)
  const [gait, setGait] = useState<GaitMode>('walk')
  const [paused, setPaused] = useState(false)
  const simRef = useRef<MujocoG1Handle>(null)

  const switchMode = (next: 'stars' | 'mujoco') => {
    setPaused(false)
    const url = new URL(window.location.href)
    if (next === 'mujoco') url.searchParams.set('sim', 'mujoco')
    else url.searchParams.delete('sim')
    window.history.replaceState(null, '', url)
    window.dispatchEvent(new Event(SIM_EVENT))
  }

  return (
    <figure className="plate">
      <div className="plate-head">
        <div className="lang-switch plate-mode" role="group" aria-label="Simulation view">
          <button type="button" aria-pressed={mode === 'stars'} onClick={() => switchMode('stars')}>
            {ui.figure.modeStars[lang]}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'mujoco'}
            onMouseEnter={() => void loadMujocoViewer()}
            onFocus={() => void loadMujocoViewer()}
            onClick={() => switchMode('mujoco')}
          >
            {ui.figure.modeMujoco[lang]}
          </button>
        </div>
      </div>

      <div className="plate-frame">
        {mode === 'stars' ? (
          <PointLightWalker showBones={showBones} paused={paused} label={ui.figure.alt[lang]} />
        ) : (
          <Suspense
            fallback={
              <div className="mujoco-overlay" role="status">
                {ui.figure.loadingMujoco[lang]}
              </div>
            }
          >
            <LazyMujocoG1Viewer
              gait={gait}
              paused={paused}
              label={ui.figure.mujocoAlt[lang]}
              loadingText={ui.figure.loadingMujoco[lang]}
              errorText={ui.figure.mujocoError[lang]}
              controlRef={simRef}
            />
          </Suspense>
        )}
      </div>

      <div className="plate-bar">
        <p className="plate-caption">
          {mode === 'stars' ? ui.figure.caption[lang] : ui.figure.mujocoCaption[lang]}
        </p>
        <div className="plate-controls">
          {mode === 'stars' ? (
            <button type="button" className="plate-btn" aria-pressed={showBones} onClick={() => setShowBones((v) => !v)}>
              <span className="plate-check" aria-hidden="true">
                {showBones && <Check size={12} />}
              </span>
              {ui.figure.showBones[lang]}
            </button>
          ) : (
            <>
              <button
                type="button"
                className="plate-btn"
                aria-pressed={gait === 'walk'}
                onClick={() => setGait((g) => (g === 'walk' ? 'stand' : 'walk'))}
              >
                {gait === 'walk' ? ui.figure.gaitWalk[lang] : ui.figure.gaitStand[lang]}
              </button>
              <button type="button" className="plate-btn plate-btn-signal" onClick={() => simRef.current?.pushTorso()}>
                {ui.figure.pushTorso[lang]}
              </button>
              <button type="button" className="plate-btn" onClick={() => simRef.current?.reset()}>
                {ui.figure.resetSim[lang]}
              </button>
            </>
          )}
          <button
            type="button"
            className="plate-btn motion-only"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? ui.animation.play[lang] : ui.animation.pause[lang]}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
            {paused ? ui.figure.play[lang] : ui.figure.pause[lang]}
          </button>
        </div>
      </div>
    </figure>
  )
}

const FIELD_EVENT = 'fieldchange'
const readField = (): FieldFilter => {
  const param = new URLSearchParams(window.location.search).get('field')
  return param === 'robotics' || param === 'astrophysics' ? param : 'all'
}
const subscribeField = (onChange: () => void) => {
  window.addEventListener(FIELD_EVENT, onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    window.removeEventListener(FIELD_EVENT, onChange)
    window.removeEventListener('popstate', onChange)
  }
}

function Research({ lang }: { lang: Lang }) {
  // The filter lives in the URL (?field=), so it is shareable; the prerendered HTML shows "all".
  const field = useSyncExternalStore(subscribeField, readField, () => 'all' as FieldFilter)

  const choose = (next: FieldFilter) => {
    const url = new URL(window.location.href)
    if (next === 'all') url.searchParams.delete('field')
    else url.searchParams.set('field', next)
    window.history.replaceState(null, '', url)
    window.dispatchEvent(new Event(FIELD_EVENT))
  }

  const visible = field === 'all' ? publications : publications.filter((p) => p.field === field)

  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="research-title" className="section-title">
            {ui.researchTitle[lang]}
          </h2>
          <div className="filters" role="group" aria-label={ui.filterLabel[lang]}>
            {(['all', 'robotics', 'astrophysics'] as const).map((key) => (
              <button key={key} type="button" className="filter" aria-pressed={field === key} onClick={() => choose(key)}>
                {ui.filters[key][lang]}{' '}
                <span className="filter-count">
                  <span className="visually-hidden">(</span>
                  {PUB_COUNTS[key]}
                  <span className="visually-hidden">)</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <p className="visually-hidden" role="status">
          {ui.resultCount[lang].replace('{n}', String(visible.length))}
        </p>

        <ol className="biblio">
          {visible.map((p) => (
            <li key={p.id} className="biblio-item">
              <span className="biblio-year">{p.year}</span>
              <div>
                <p className="biblio-title" lang={p.kind === 'journal' ? 'en' : undefined}>
                  {p.url ? (
                    <ExternalLink href={p.url} lang={lang} className="text-link">
                      {p.title[lang]}
                      <ArrowUpRight size={14} className="inline-icon" />
                    </ExternalLink>
                  ) : (
                    p.title[lang]
                  )}
                </p>
                <p className="biblio-meta">
                  <span>{p.venue[lang]}</span>{' '}
                  <span className="biblio-role" data-first={p.firstAuthor || undefined}>
                    {p.firstAuthor ? ui.firstAuthor[lang] : ui.coAuthor[lang]}
                  </span>{' '}
                  <span>{p.kind === 'journal' ? ui.journal[lang] : ui.talk[lang]}</span>
                </p>
                {p.note && <p className="biblio-note">{p.note[lang]}</p>}
              </div>
            </li>
          ))}
        </ol>

        <h3 className="sub-title">{ui.codeTitle[lang]}</h3>
        <ul className="rows">
          {repos.map((r) => (
            <li key={r.name}>
              <ExternalLink href={r.url} lang={lang} className="row-link">
                <span className="row-main">
                  <span className="repo-name" translate="no">
                    {r.name}
                  </span>{' '}
                  <span className="row-desc">{r.description[lang]}</span>
                </span>{' '}
                <span className="row-side" translate="no">
                  {r.language}
                </span>
                <ArrowUpRight size={16} className="row-arrow" />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contact({ lang }: { lang: Lang }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
      timer.current = window.setTimeout(() => setStatus('idle'), 2500)
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="section-title">
          {ui.contactTitle[lang]}
        </h2>
        <p className="contact-body">{ui.contactBody[lang]}</p>
        <p className="contact-email">
          <a href={`mailto:${profile.email}`} translate="no">
            {profile.email}
          </a>
        </p>
        <div className="copy-row">
          <button type="button" className="button button-line" onClick={copy}>
            {status === 'copied' ? <Check size={16} /> : <Copy size={16} />}
            {ui.copy[lang]}
          </button>
          <p className="copy-status" role="status">
            {status === 'copied' ? ui.copied[lang] : status === 'failed' ? ui.copyFailed[lang] : ''}
          </p>
        </div>

        <h3 className="sub-title">{ui.elsewhere[lang]}</h3>
        <ul className="links">
          {links.map((l) => (
            <li key={l.id}>
              <ExternalLink href={l.url} lang={lang} rel={l.id === 'scholar' ? 'noreferrer' : 'noreferrer me'} className="link-item">
                <span className="link-icon">{linkIcon[l.id]}</span>
                <span className="link-label" translate="no">
                  {l.label}
                </span>{' '}
                <span className="link-handle" translate="no">
                  {l.handle}
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function App({ lang }: { lang: Lang }) {
  const primaryName = lang === 'ja' ? profile.nameJa : profile.nameEn
  const secondaryName = lang === 'ja' ? profile.nameEn : profile.nameJa

  return (
    <>
      <a href="#main" className="skip-link">
        {ui.skip[lang]}
      </a>
      <Header lang={lang} />

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-name">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1 id="hero-name" className="hero-name" translate="no">
                {primaryName}
              </h1>
              <p className="hero-alt" translate="no" lang={lang === 'ja' ? 'en' : 'ja'}>
                {secondaryName}
              </p>
              <p className="hero-positioning">{profile.positioning[lang]}</p>

              <dl className="facts">
                {profile.facts.map((f) => (
                  <div key={f.term.en} className="fact">
                    <dt>{f.term[lang]}</dt>
                    <dd>{f.value[lang]}</dd>
                  </div>
                ))}
              </dl>
              <p className="print-only" translate="no">
                {profile.email} · {SITE_HOST}
              </p>

              <div className="actions">
                <a className="button button-solid" href={`mailto:${profile.email}`}>
                  <Mail size={16} />
                  {ui.emailMe[lang]}
                </a>
                <a className="button button-line" href={`${BASE}cv-${lang}.pdf`} download={`Akira_Tokiwa_CV_${lang.toUpperCase()}.pdf`}>
                  <Download size={16} />
                  {ui.downloadCv[lang]}
                </a>
              </div>
            </div>
            <HeroFigure lang={lang} />
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div>
              <h2 id="about-title" className="section-title">
                {ui.aboutTitle[lang]}
              </h2>
              <div className="prose">
                {about.paragraphs[lang].map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </div>
            <div className="skills-block">
              <h3 className="sub-title sub-title-tight">{ui.skillsTitle[lang]}</h3>
              <dl className="skills">
                {about.skills.map((s) => (
                  <div key={s.area.en} className="skill-row">
                    <dt>{s.area[lang]}</dt>
                    <dd>{s.items[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="work" className="section" aria-labelledby="work-title">
          <div className="wrap">
            <h2 id="work-title" className="section-title">
              {ui.workTitle[lang]}
            </h2>
            <ol className="timeline">
              {timeline.map((t) => (
                <li key={t.start} className="timeline-item">
                  <p className="timeline-years">
                    <time dateTime={t.start}>{t.start}</time>–
                    {t.end ? <time dateTime={t.end}>{t.end}</time> : ui.present[lang]}
                  </p>
                  <div>
                    <h3 className="timeline-role">{t.role[lang]}</h3>
                    <p className="timeline-org">{t.organization[lang]}</p>
                    <p className="timeline-summary">{t.summary[lang]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Research lang={lang} />

        <section id="writing" className="section" aria-labelledby="writing-title">
          <div className="wrap">
            <h2 id="writing-title" className="section-title">
              {ui.writingTitle[lang]}
            </h2>
            <ul className="rows">
              {posts.map((p) => {
                const content = (
                  <>
                    <span className="row-main">
                      <span className="post-title">{p.title[lang]}</span>{' '}
                      <span className="row-desc">{p.summary[lang]}</span>
                    </span>{' '}
                    <span className="row-side">
                      <span translate="no">{p.source}</span>
                      <br />
                      {p.month ? <time dateTime={p.month}>{formatMonth(p.month, lang)}</time> : ui.ongoing[lang]}
                    </span>
                    {p.url && <ArrowUpRight size={16} className="row-arrow" />}
                  </>
                )
                return (
                  <li key={p.id}>
                    {p.url ? (
                      <ExternalLink href={p.url} lang={lang} className="row-link">
                        {content}
                      </ExternalLink>
                    ) : (
                      <div className="row-link row-static">{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <Contact lang={lang} />
      </main>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p>
            © 2026 <span lang="en" translate="no">{profile.nameEn}</span>
          </p>
          <a href="#top" className="text-link footer-top">
            {ui.backToTop[lang]}
          </a>
        </div>
      </footer>
    </>
  )
}
