import { createFileRoute, notFound } from '@tanstack/react-router'
import ProjectPageView, { ProjectNotFoundView } from '../components/ProjectPageView'
import { getProject } from '../data/projects'

export const Route = createFileRoute('/projecten/$slug')({
  ssr: true,
  loader: async ({ params }) => {
    const project = await getProject({ data: { slug: params.slug, locale: 'nl' } })
    if (!project) {
      throw notFound()
    }
    return project
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Project'} — Vincent Verboven` },
      { name: 'description', content: loaderData?.summary ?? 'Een uitgelicht project.' },
    ],
  }),
  notFoundComponent: () => <ProjectNotFoundView locale="nl" />,
  component: ProjectPage,
})

function ProjectPage() {
  const project = Route.useLoaderData()
  return <ProjectPageView project={project} locale="nl" />
}
