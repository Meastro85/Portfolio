import { createFileRoute, Link } from '@tanstack/react-router'
import { Suspense, use } from 'react'
import { z } from 'zod'
import logoMark from '../../assets/logo-mark.svg?url'
import type { Project } from '../data/projects'
import { getAvailability, listProjects, projectTags } from '../data/projects'

const searchSchema = z.object({
  query: z.string().trim().max(80).catch('').optional(),
  tag: z.enum(['all', ...projectTags]).catch('all').optional(),
  // Keep old category URLs working while the filter now covers all project tags.
  category: z.enum(['all', 'backend', 'dotnet', 'cloud']).catch('all').optional(),
})

const legacyCategoryTag: Record<string, (typeof projectTags)[number]> = {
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

const strengths = [
  {
    icon: '</>',
    title: 'Clean Code',
    description: 'Maintainable, readable, and well-structured code.',
  },
  {
    icon: '◈',
    title: 'Scalable Systems',
    description: 'Designed for growth and long-term stability.',
  },
  {
    icon: 'ϟ',
    title: 'Problem Solving',
    description: 'Turning complex problems into simple solutions.',
  },
  {
    icon: '☁',
    title: 'Modern Tech',
    description: '.NET, Go, Docker, Kubernetes, Cloud & more.',
  },
]

export const Route = createFileRoute('/')({
  ssr: true,
  validateSearch: searchSchema,
  loaderDeps: ({ search }) => ({
    query: search.query ?? '',
    tag:
      search.tag ??
      (search.category ? legacyCategoryTag[search.category] : undefined) ??
      'all',
    category: search.category ?? 'all',
  }),
  loader: ({ deps }) => ({
    projects: listProjects({ data: deps }),
    availability: getAvailability(),
  }),
  head: () => ({
    meta: [
      { title: 'Vincent Verboven — Backend Software Developer' },
      {
        name: 'description',
        content:
          'Backend software developer building reliable, scalable systems with clean code, performance, and real-world solutions in mind.',
      },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  const search = Route.useSearch()
  const { projects, availability } = Route.useLoaderData()

  return (
    <main>
      <section className="hero">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />Go &amp; .NET Backend Developer</p>
            <h1>Vincent<br />Verboven</h1>
            <p className="hero-description">
              My projects span Go and .NET: a semantic kernel, a dependency-injection
              library, and a Kubernetes dashboard.
            </p>
            <div className="hero-actions">
              <Link to="/" hash="work" className="button button-primary">
                View projects <span aria-hidden="true">→</span>
              </Link>
              <a className="button button-secondary" href="https://github.com/" target="_blank" rel="noreferrer">
                <GitHubIcon /> GitHub
              </a>
            </div>
          </div>
          <div className="hero-emblem" aria-hidden="true">
            <span className="hero-streak streak-one" />
            <span className="hero-streak streak-two" />
            <img src={logoMark} alt="" />
          </div>
          <div className="availability" aria-label="Availability">
            <Suspense fallback={<span className="availability-value">Checking availability</span>}>
              <Availability promise={availability} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="about-strip">
        <div className="page-width about-strip-inner">
          <div className="about-summary">
            <p className="eyebrow"><span className="eyebrow-line" />About me</p>
            <h2>Turning ideas into<br />reliable backend systems.</h2>
            <p>
              I’m Vincent Verboven, a backend developer who enjoys building
              scalable, maintainable and efficient systems. I work primarily
              with .NET, C#, Go and modern cloud technologies.
            </p>
            <Link to="/about" className="button button-secondary">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="strength-grid">
            {strengths.map((strength) => (
              <article className="strength" key={strength.title}>
                <span className="strength-icon" aria-hidden="true">{strength.icon}</span>
                <h3>{strength.title}</h3>
                <p>{strength.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills-section page-width">
        <p className="eyebrow"><span className="eyebrow-line" />Skills</p>
        <h2>Technologies I work with</h2>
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
            <p className="eyebrow">Featured projects</p>
            <h2>Some things I’ve built</h2>
          </div>
          <a className="text-link" href="#work">
            View all projects <span aria-hidden="true">→</span>
          </a>
        </div>

        <form className="project-filters" method="get" action="/">
          <label className="search-field">
            <span className="sr-only">Search projects</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              name="query"
              placeholder="Find a project"
              defaultValue={search.query ?? ''}
              maxLength={80}
            />
          </label>
          <label className="sr-only" htmlFor="tag-filter">
            Filter projects by tag
          </label>
          <select
            id="tag-filter"
            className="category-select"
            name="tag"
            defaultValue={
              search.tag ??
              (search.category ? legacyCategoryTag[search.category] : undefined) ??
              'all'
            }
          >
            <option value="all">All projects</option>
            {projectTags.map((tag) => (
              <option value={tag} key={tag}>{tag}</option>
            ))}
          </select>
          <button type="submit" className="button button-secondary">Filter</button>
        </form>

        <Suspense fallback={<ProjectGridSkeleton />}>
          <ProjectGrid promise={projects} />
        </Suspense>
      </section>

      <section className="closing-cta">
        <div className="page-width closing-cta-inner">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" />Get in touch</p>
            <h2>Let’s build something great.</h2>
            <p>
              I’m always open for new opportunities, collaborations<br className="desktop-break" />
              or just a good tech chat.
            </p>
          </div>
          <div className="closing-actions">
            <Link to="/contact" className="button button-primary">
              Send me a message <span aria-hidden="true">→</span>
            </Link>
            <div className="social-links">
              <a href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer"><GitHubIcon /></a>
              <a href="https://www.linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
              <Link to="/contact" aria-label="Email Vincent"><MailIcon /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Availability({ promise }: { promise: Promise<string> }) {
  return <span className="availability-value">{use(promise)}</span>
}

function ProjectGrid({ promise }: { promise: Promise<Project[]> }) {
  const projects = use(promise)

  if (projects.length === 0) {
    return <p className="empty-state">No projects match those filters. Try another search.</p>
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.slug}>
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className={`project-art project-art-${project.color}`}
            style={
              project.logoGlowColor
                ? {
                    background: `radial-gradient(circle at 50% 110%, ${project.logoGlowColor}, transparent 58%), #100f0e`,
                  }
                : undefined
            }
            aria-label={`View ${project.title} project`}
          >
            {project.logo ? (
              <img className="project-logo" src={project.logo} alt={project.title} />
            ) : (
              <span className="project-monogram">{project.monogram}</span>
            )}
            <span className="project-art-arrow" aria-hidden="true">↗</span>
          </Link>
          <div className="project-meta">
            <div>
              <h3>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="project-title-link"
                >
                  {project.title}
                </Link>
              </h3>
              <p>{project.summary}</p>
            </div>
          </div>
          <ul className="project-tags">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </article>
      ))}
    </div>
  )
}

function ProjectGridSkeleton() {
  return (
    <div className="project-grid" aria-label="Loading projects">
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
