import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  Globe,
  GraduationCap,
  IdCard,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { ArticleModal } from './components/ArticleModal'
import { Header } from './components/Header'
import {
  type Lang,
  type PostItem,
  type ProjectCategory,
  type PublicationField,
  type SocialLink,
  siteData,
} from './data/siteData'

type ProjectFilter = 'all' | ProjectCategory
type PubFilter = 'all' | PublicationField

const CURRENT_YEAR = new Date().getFullYear()

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.51 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10.02 10.02 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.33.71.97.71 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.62.73.51A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
    </svg>
  )
}

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19C7.91 9.19 8.53 8.57 8.53 7.81C8.53 7.05 7.91 6.43 7.15 6.43C6.39 6.43 5.77 7.05 5.77 7.81C5.77 8.57 6.39 9.19 7.15 9.19M18.04 17.34V13.4C18.04 11.47 17.62 9.98 15.37 9.98C14.28 9.98 13.55 10.58 13.25 11.14H13.22V10.17H10.94V17.34H13.32V13.79C13.32 12.85 13.5 11.95 14.66 11.95C15.8 11.95 15.82 13.02 15.82 13.85V17.34H18.04Z" />
    </svg>
  )
}

function getSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon size={18} />
    case 'x':
      return <MessageSquare size={18} />
    case 'zenn':
      return <Code2 size={18} />
    case 'linkedin':
      return <LinkedInIcon size={18} />
    case 'orcid':
      return <IdCard size={18} />
    case 'scholar':
      return <GraduationCap size={18} />
    default:
      return <Globe size={18} />
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'ja'
    const saved = window.localStorage.getItem('portal-lang')
    return saved === 'en' || saved === 'ja' ? saved : 'ja'
  })
  const [pubFilter, setPubFilter] = useState<PubFilter>('all')
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all')
  const [activePost, setActivePost] = useState<PostItem | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem('portal-lang', lang)
  }, [lang])

  const filteredPublications =
    pubFilter === 'all'
      ? siteData.publications
      : siteData.publications.filter((pub) => pub.field === pubFilter)

  const filteredProjects =
    projectFilter === 'all'
      ? siteData.projects
      : siteData.projects.filter((project) => project.category === projectFilter)

  const categoryLabels: Record<ProjectCategory, string> = {
    robotics: siteData.ui.filterRobotics[lang],
    astrophysics: siteData.ui.filterAstro[lang],
    web: siteData.ui.filterWeb[lang],
  }

  const pubFilterButtons: { key: PubFilter; label: string }[] = [
    { key: 'all', label: siteData.ui.pubAll[lang] },
    { key: 'robotics', label: siteData.ui.pubRobotics[lang] },
    { key: 'astrophysics', label: siteData.ui.pubAstro[lang] },
  ]

  const projectFilterButtons: { key: ProjectFilter; label: string }[] = [
    { key: 'all', label: siteData.ui.filterAll[lang] },
    { key: 'astrophysics', label: siteData.ui.filterAstro[lang] },
    { key: 'web', label: siteData.ui.filterWeb[lang] },
  ]

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteData.profile.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${siteData.profile.email}`
    }
  }

  return (
    <div id="top">
      <Header lang={lang} onChangeLang={setLang} />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{siteData.profile.status[lang]}</span>
            </div>

            <h1 className="hero-title">
              {lang === 'ja' ? siteData.profile.nameJa : siteData.profile.nameEn}
              <span className="hero-title-sub">
                {lang === 'ja' ? siteData.profile.nameEn : siteData.profile.nameJa}
              </span>
            </h1>
            <p className="hero-role">
              {siteData.profile.handle} · {siteData.profile.role[lang]}
            </p>
            <p className="hero-tagline">{siteData.profile.tagline[lang]}</p>

            <div className="hero-cta">
              <a href="#publications" className="btn btn-primary">
                <span>{siteData.ui.viewResearch[lang]}</span>
                <ArrowRight size={16} />
              </a>
              <a href="#links" className="btn btn-secondary">
                <span>{siteData.ui.contactLinks[lang]}</span>
              </a>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <MapPin size={15} />
                {siteData.profile.location[lang]}
              </span>
              <a
                href="https://github.com/atokiwa-tech"
                target="_blank"
                rel="noreferrer"
                className="hero-meta-item nav-link"
              >
                <GitHubIcon size={15} />
                github.com/atokiwa-tech
              </a>
              <a
                href={`https://orcid.org/${siteData.profile.orcid}`}
                target="_blank"
                rel="noreferrer"
                className="hero-meta-item nav-link"
              >
                <IdCard size={15} />
                ORCID: {siteData.profile.orcid}
              </a>
              <a
                href="https://zenn.dev/atokiwa"
                target="_blank"
                rel="noreferrer"
                className="hero-meta-item nav-link"
              >
                <FileText size={15} />
                zenn.dev/atokiwa
              </a>
            </div>
          </div>
        </section>

        {/* 01 / About */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">01 / Profile</div>
                <h2 className="section-title">{siteData.ui.aboutHeading[lang]}</h2>
                <p className="section-sub">{siteData.ui.aboutSub[lang]}</p>
              </div>
            </div>

            <div className="about-grid">
              <div className="bio-card">
                {siteData.profile.bio[lang].map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div>
                <h3 className="sub-heading">
                  <Briefcase size={15} />
                  {siteData.ui.careerHeading[lang]}
                </h3>
                <div className="timeline-list">
                  {siteData.timeline.map((item) => (
                    <div key={item.period} className="timeline-item">
                      <div className="timeline-period">{item.period}</div>
                      <div className="timeline-role">{item.role[lang]}</div>
                      <div className="timeline-org">{item.organization[lang]}</div>
                      <p className="timeline-summary">{item.summary[lang]}</p>
                    </div>
                  ))}
                </div>

                <h3 className="sub-heading">
                  <Sparkles size={15} />
                  {siteData.ui.skillsHeading[lang]}
                </h3>
                <div className="skills-grid">
                  {siteData.skills.map((group) => (
                    <div key={group.category.en}>
                      <div className="skill-group-label">{group.category[lang]}</div>
                      <div className="tag-list">
                        {group.items.map((skill) => (
                          <span key={skill} className="tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 / Research & Publications */}
        <section id="publications" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">02 / Research</div>
                <h2 className="section-title">{siteData.ui.pubHeading[lang]}</h2>
                <p className="section-sub">{siteData.ui.pubSub[lang]}</p>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Publication fields">
                {pubFilterButtons.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    role="tab"
                    aria-selected={pubFilter === btn.key}
                    className={`filter-btn ${pubFilter === btn.key ? 'active' : ''}`}
                    onClick={() => setPubFilter(btn.key)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pub-list">
              {filteredPublications.map((pub) => (
                <article key={pub.id} className="pub-item">
                  <div className="pub-year">{pub.year}</div>
                  <div className="pub-content">
                    <div className="pub-meta">
                      <span
                        className={`badge ${pub.role === 'first' ? '' : 'badge-neutral'}`}
                      >
                        {pub.role === 'first'
                          ? siteData.ui.firstAuthor[lang]
                          : siteData.ui.coAuthor[lang]}
                      </span>
                      <span className="pub-venue">{pub.venue}</span>
                    </div>
                    <h3 className="pub-title">
                      {pub.url ? (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noreferrer"
                          className="pub-title-link"
                        >
                          <span>{pub.title[lang]}</span>
                          <ArrowUpRight size={15} />
                        </a>
                      ) : (
                        pub.title[lang]
                      )}
                    </h3>
                    {pub.note && <p className="pub-note">{pub.note[lang]}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 / Open-Source & Projects */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">03 / Repositories</div>
                <h2 className="section-title">{siteData.ui.projectsHeading[lang]}</h2>
                <p className="section-sub">{siteData.ui.projectsSub[lang]}</p>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Project categories">
                {projectFilterButtons.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === btn.key}
                    className={`filter-btn ${projectFilter === btn.key ? 'active' : ''}`}
                    onClick={() => setProjectFilter(btn.key)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-top">
                    <span className="project-year">{project.year}</span>
                    <span className="badge">{categoryLabels[project.category]}</span>
                  </div>

                  <h3 className="project-title">{project.title[lang]}</h3>
                  <p className="project-desc">{project.description[lang]}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag tag-subtle">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {(project.repoUrl || project.liveUrl) && (
                    <div className="project-footer">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                        >
                          <GitHubIcon size={14} />
                          <span>{siteData.ui.sourceCode[lang]}</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                        >
                          <span>{siteData.ui.liveDemo[lang]}</span>
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04 / Writing & Tech Blog */}
        <section id="writing" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">04 / Writing</div>
                <h2 className="section-title">{siteData.ui.writingHeading[lang]}</h2>
                <p className="section-sub">{siteData.ui.writingSub[lang]}</p>
              </div>
            </div>

            <div className="posts-list">
              {siteData.posts.map((post) =>
                post.externalUrl ? (
                  <a
                    key={post.id}
                    href={post.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="post-row"
                  >
                    <span className="post-date">{post.date}</span>
                    <div>
                      <div className="post-meta-line">
                        <span className="post-kind">
                          {siteData.ui.kindLabel[post.kind][lang]}
                        </span>
                        <span className="post-readtime">{post.source}</span>
                      </div>
                      <h3 className="post-title">{post.title[lang]}</h3>
                      <p className="post-summary">{post.summary[lang]}</p>
                    </div>
                    <span className="post-action">
                      {siteData.ui.openExternal[lang]}
                      <ArrowUpRight size={15} />
                    </span>
                  </a>
                ) : (
                  <button
                    key={post.id}
                    type="button"
                    className="post-row"
                    onClick={() => setActivePost(post)}
                  >
                    <span className="post-date">{post.date}</span>
                    <div>
                      <div className="post-meta-line">
                        <span className="post-kind">
                          {siteData.ui.kindLabel[post.kind][lang]}
                        </span>
                        <span className="post-readtime">{post.source}</span>
                      </div>
                      <h3 className="post-title">{post.title[lang]}</h3>
                      <p className="post-summary">{post.summary[lang]}</p>
                    </div>
                    <span className="post-action">
                      <BookOpen size={15} />
                      {siteData.ui.readMore[lang]}
                    </span>
                  </button>
                ),
              )}
            </div>
          </div>
        </section>

        {/* 05 / Links & Accounts */}
        <section id="links" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">05 / Links</div>
                <h2 className="section-title">{siteData.ui.linksHeading[lang]}</h2>
                <p className="section-sub">{siteData.ui.linksSub[lang]}</p>
              </div>
            </div>

            <div className="links-grid">
              {siteData.links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-card"
                >
                  <div className="link-card-top">
                    <span className="link-icon-wrap">{getSocialIcon(link.id)}</span>
                    <ArrowUpRight size={16} />
                  </div>
                  <div>
                    <div className="link-label">{link.label}</div>
                    <div className="link-handle">{link.handle}</div>
                  </div>
                  <p className="link-desc">{link.description[lang]}</p>
                </a>
              ))}
            </div>

            <div className="email-bar">
              <div className="email-info">
                <span className="link-icon-wrap">
                  <Mail size={18} />
                </span>
                <a href={`mailto:${siteData.profile.email}`} className="email-address">
                  {siteData.profile.email}
                </a>
              </div>
              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>
                  {copiedEmail ? siteData.ui.copied[lang] : siteData.ui.copyEmail[lang]}
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {CURRENT_YEAR} {siteData.profile.nameEn} ({siteData.profile.nameJa}) · Hosted on
            GitHub Pages
          </span>
          <a href="#top" className="footer-top-link">
            <ArrowUp size={14} />
            <span>{siteData.ui.backToTop[lang]}</span>
          </a>
        </div>
      </footer>

      <ArticleModal post={activePost} lang={lang} onClose={() => setActivePost(null)} />
    </div>
  )
}

export default App
