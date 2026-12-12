import { createFileRoute, notFound } from '@tanstack/react-router'
import ProjectPageView, { ProjectNotFoundView } from '../components/ProjectPageView'
import { getProject } from '../data/projects'

export const Route = createFileRoute('/en/projects/$slug')({
  ssr: true,
  loader: async ({ params }) => {
    const project = await getProject({ data: { slug: params.slug, locale: 'en' } })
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
  notFoundComponent: () => <ProjectNotFoundView locale="en" />,
  component: ProjectPage,
})

function ProjectPage() {
  const project = Route.useLoaderData()
  return <ProjectPageView project={project} locale="en" />
}
