import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { getProject } from '../data/projects'

export const Route = createFileRoute('/projects/$slug')({
  ssr: true,
  loader: async ({ params }) => {
    const project = await getProject({ data: { slug: params.slug } })
    if (!project) {
      throw notFound()
    }
    return project
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Project'} — Vincent Verboven` },
      {
        name: 'description',
        content: loaderData?.summary ?? 'A selected project.',
      },
    ],
  }),
  notFoundComponent: ProjectNotFound,
  component: ProjectPage,
})

function ProjectPage() {
  const project = Route.useLoaderData()

  return (
    <main className="page-width project-detail">
      <Link to="/" hash="work" className="text-link back-link">
        <span aria-hidden="true">←</span> All projects/work
      </Link>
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
          <p className="eyebrow">Featured project</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {(project.githubUrl || project.websiteUrl) && (
            <div className="project-external-links">
              {project.githubUrl && (
                <a
                  className="button button-secondary"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </a>
              )}
              {project.websiteUrl && (
                <a
                  className="button button-secondary"
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit project
                </a>
              )}
            </div>
          )}
        </div>
        <div className="detail-description">
          <h2>Project story</h2>
          {project.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2>Focus</h2>
          <ul className="stack-list">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </main>
  )
}

function ProjectNotFound() {
  return (
    <main className="page-width content-page">
      <p className="eyebrow">Project not found</p>
      <h1>This one may have <em>moved on.</em></h1>
      <Link to="/" hash="work" className="button button-dark">
        Back to selected work
      </Link>
    </main>
  )
}
