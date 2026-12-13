import { Suspense, use, useEffect, useState, type FormEvent, type MouseEvent } from 'react'
import logoMark from '../../assets/logo-mark.svg?url'
import type { Project, ProjectTag } from '../data/projects'
import { projectTags } from '../data/projects'
import { copy, localizedPath, type Locale } from '../i18n'

type Search = {
  query?: string
  tag?: 'all' | ProjectTag
  category?: 'all' | 'backend' | 'dotnet' | 'cloud'
}

type Props = {
  locale: Locale
  search: Search
  projects: Promise<Project[]>
  availability: Promise<string>
  onFilterChange: (filters: { query: string; tag: 'all' | ProjectTag }) => void
}

const legacyCategoryTag: Partial<Record<NonNullable<Search['category']>, ProjectTag>> = {
  backend: 'Backend',
  dotnet: '.NET',
  cloud: 'Kubernetes',
}

const skills = [
  { icon: 'C#', name: 'C# / .NET' },
  { icon: 'GO', name: 'Go' },
  { icon: '▤', name: 'SQL' },
  { icon: '◉', name: 'Docker' },
  { icon: '⬡', name: 'Kubernetes' },
  { icon: '⌘', name: 'Linux' },
  { icon: 'A', name: 'Angular' },
  { icon: 'TS', name: 'TypeScript' },
  { icon: '⌥', name: 'Git' },
  { icon: '☁', name: 'Azure / Cloud' },
]

export default function HomePageView({
  locale,
  search,
  projects,
  availability,
  onFilterChange,
}: Props) {
  const text = copy[locale]
  const selectedTag = search.tag ?? legacyCategoryTag[search.category ?? 'all'] ?? 'all'
  const [queryInput, setQueryInput] = useState(search.query ?? '')
  const [tagInput, setTagInput] = useState<'all' | ProjectTag>(selectedTag)

  useEffect(() => {
    setQueryInput(search.query ?? '')
    setTagInput(selectedTag)
  }, [search.query, selectedTag])

  const handleFilterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onFilterChange({ query: queryInput.trim(), tag: tagInput })
  }

  const handleViewAllClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    setQueryInput('')
    setTagInput('all')
    onFilterChange({ query: '', tag: 'all' })
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />{text.home.role}</p>
            <h1>Vincent<br />Verboven</h1>
            <p className="hero-description">{text.home.hero}</p>
            <div className="hero-actions">
              <a href={`${localizedPath(locale, '/')}#work`} className="button button-primary">
                {text.home.viewProjects} <span aria-hidden="true">→</span>
              </a>
              <a className="button button-secondary" href="https://github.com/Meastro85" target="_blank" rel="noreferrer">
                <GitHubIcon /> {text.home.github}
              </a>
            </div>
          </div>
          <div className="hero-emblem" aria-hidden="true">
            <span className="hero-streak streak-one" />
            <span className="hero-streak streak-two" />
            <img src={logoMark} alt="" />
          </div>
          <div className="availability" aria-label={locale === 'nl' ? 'Beschikbaarheid' : 'Availability'}>
            <Suspense fallback={<span className="availability-value">{text.home.checking}</span>}>
              <Availability promise={availability} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="about-strip">
        <div className="page-width about-strip-inner">
          <div className="about-summary">
            <p className="eyebrow"><span className="eyebrow-line" />{text.home.aboutLabel}</p>
            <h2>{text.home.aboutTitle}</h2>
            <p>{text.home.aboutSummary}</p>
            <a href={localizedPath(locale, '/about')} className="button button-secondary">
              {text.home.moreAbout} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="strength-grid">
            {text.home.strengths.map(([title, description], index) => (
              <article className="strength" key={title}>
                <span className="strength-icon" aria-hidden="true">{['</>', '◈', 'ϟ', '☁'][index]}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section page-width">
        <p className="eyebrow"><span className="eyebrow-line" />{text.home.skillsLabel}</p>
        <h2>{text.home.skillsTitle}</h2>
        <div className="skill-list">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill.name}>
              <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
              {skill.name}
            </span>
          ))}
        </div>
      </section>

      <section className="work-section page-width" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{text.home.featured}</p>
            <h2>{text.home.projectsTitle}</h2>
          </div>
          <a
            className="text-link"
            href={`${localizedPath(locale, '/')}#work`}
            onClick={handleViewAllClick}
          >
            {text.home.viewAll} <span aria-hidden="true">→</span>
          </a>
        </div>

        <form
          className="project-filters"
          method="get"
          action={`${localizedPath(locale, '/')}#work`}
          onSubmit={handleFilterSubmit}
        >
          <label className="search-field">
            <span className="sr-only">{text.home.search}</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              name="query"
              placeholder={text.home.search}
              value={queryInput}
              onChange={(event) => setQueryInput(event.target.value)}
              maxLength={80}
            />
          </label>
          <label className="sr-only" htmlFor="tag-filter">
            {text.home.filterLabel}
          </label>
          <select
            id="tag-filter"
            className="category-select"
            name="tag"
            value={tagInput}
            onChange={(event) => setTagInput(event.target.value as 'all' | ProjectTag)}
          >
            <option value="all">{text.home.allProjects}</option>
            {projectTags.map((tag) => (
              <option value={tag} key={tag}>{tag}</option>
            ))}
          </select>
          <button type="submit" className="button button-secondary">{text.home.filter}</button>
        </form>

        <Suspense fallback={<ProjectGridSkeleton label={text.home.projectsTitle} />}>
          <ProjectGrid
            promise={projects}
            locale={locale}
            emptyLabel={text.home.empty}
            query={search.query ?? ''}
            tag={selectedTag}
            category={search.category ?? 'all'}
          />
        </Suspense>
      </section>

      <section className="closing-cta">
        <div className="page-width closing-cta-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />{text.home.getInTouch}</p>
            <h2>{text.home.ctaTitle}</h2>
            <p>{text.home.ctaSummary}</p>
          </div>
          <div className="closing-actions">
            <a href={localizedPath(locale, '/contact')} className="button button-primary">
              {text.home.sendMessage} <span aria-hidden="true">→</span>
            </a>
            <div className="social-links">
              <a href="https://github.com/Meastro85" aria-label={text.home.github} target="_blank" rel="noreferrer"><GitHubIcon /></a>
              <a href="https://www.linkedin.com/in/vincent-verboven/" aria-label={text.home.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              <a href={localizedPath(locale, '/contact')} aria-label={text.home.email}><MailIcon /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Availability({ promise }: { promise: Promise<string> }) {
  const value = use(promise)
  return <span className="availability-value">{value}</span>
}

function ProjectGrid({ promise, locale, emptyLabel, query, tag, category }: {
  promise: Promise<Project[]>
  locale: Locale
  emptyLabel: string
  query: string
  tag: 'all' | ProjectTag
  category: NonNullable<Search['category']>
}) {
  const normalizedQuery = query.toLocaleLowerCase()
  const projects = use(promise).filter((project) => {
    const matchesCategory = category === 'all' || project.category === category
    const matchesTag = tag === 'all' || project.tags.includes(tag)
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${project.title} ${project.summary} ${project.tags.join(' ')}`
        .toLocaleLowerCase()
        .includes(normalizedQuery)

    return matchesCategory && matchesTag && matchesQuery
  })

  if (projects.length === 0) {
    return <p className="empty-state">{emptyLabel}</p>
  }

  return (
    <div className="project-grid">
      {projects.map((project) => {
        const path = localizedPath(locale, `/projects/${project.slug}`)
        return (
          <article className="project-card" key={project.slug}>
            <a
              href={path}
              className={`project-art project-art-${project.color}`}
              style={
                project.logoGlowColor
                  ? {
                      background: `radial-gradient(circle at 50% 110%, ${project.logoGlowColor}, transparent 58%), #100f0e`,
                    }
                  : undefined
              }
              aria-label={`${locale === 'nl' ? 'Bekijk project' : 'View'} ${project.title}`}
            >
              {project.logo ? (
                <img className="project-logo" src={project.logo} alt={project.title} />
              ) : (
                <span className="project-monogram">{project.monogram}</span>
              )}
              <span className="project-art-arrow" aria-hidden="true">↗</span>
            </a>
            <div className="project-meta">
              <div>
                <h3><a href={path} className="project-title-link">{project.title}</a></h3>
                <p>{project.summary}</p>
              </div>
            </div>
            <ul className="project-tags">
              {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </article>
        )
      })}
    </div>
  )
}

function ProjectGridSkeleton({ label }: { label: string }) {
  return (
    <div className="project-grid" aria-label={label}>
      {[1, 2, 3].map((item) => (
        <div className="project-skeleton" key={item}>
          <div className="skeleton-art" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line-short" />
        </div>
      ))}
    </div>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.57 0c2.12-1.45 3.06-1.15 3.06-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path fill="currentColor" d="M5.2 3.2a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1c.46-.87 1.58-1.8 3.25-1.8 3.48 0 4.13 2.3 4.13 5.3v6.4h-3.45v-5.68c0-1.36-.03-3.12-1.9-3.12-1.9 0-2.18 1.48-2.18 3.02v5.78H9V9Z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon-svg">
      <path fill="currentColor" d="M3 5.5h18a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm9 7.1 7.2-5.1H4.8l7.2 5.1Zm-8 3.9h16V9.5l-7.4 5.2a1 1 0 0 1-1.2 0L4 9.5v7Z" />
    </svg>
  )
}
