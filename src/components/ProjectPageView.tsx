import type { Project } from '../data/projects'
import { copy, localizedPath, type Locale } from '../i18n'

export default function ProjectPageView({ project, locale }: {
  project: Project
  locale: Locale
}) {
  const text = copy[locale].project

  return (
    <main className="page-width project-detail">
      <a href={`${localizedPath(locale, '/')}#work`} className="text-link back-link">
        <span aria-hidden="true">←</span> {text.back}
      </a>
      <div
        className={`detail-art project-art-${project.color}`}
        style={
          project.logoGlowColor
            ? {
                background: `radial-gradient(circle at 50% 110%, ${project.logoGlowColor}, transparent 58%), #100f0e`,
              }
            : undefined
        }
      >
        {project.logo ? (
          <img className="detail-project-logo" src={project.logo} alt={project.title} />
        ) : (
          <span className="detail-art-title">{project.monogram}</span>
        )}
      </div>
      <div className="detail-content">
        <div>
          <p className="eyebrow">{text.featured}</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {(project.githubUrl || project.websiteUrl) && (
            <div className="project-external-links">
              {project.githubUrl && (
                <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  {text.github}
                </a>
              )}
              {project.websiteUrl && (
                <a className="button button-secondary" href={project.websiteUrl} target="_blank" rel="noopener noreferrer">
                  {text.website}
                </a>
              )}
            </div>
          )}
        </div>
        <div className="detail-description">
          <h2>{text.story}</h2>
          {project.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h2>{text.focus}</h2>
          <ul className="stack-list">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </main>
  )
}

export function ProjectNotFoundView({ locale }: { locale: Locale }) {
  const text = copy[locale].project

  return (
    <main className="page-width content-page">
      <p className="eyebrow">{text.notFoundLabel}</p>
      <h1>{text.notFoundTitle}</h1>
      <a href={`${localizedPath(locale, '/')}#work`} className="button button-dark">
        {text.back}
      </a>
    </main>
  )
}
