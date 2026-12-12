import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import HomePageView from '../components/HomePageView'
import { getAvailability, listProjects, projectTags } from '../data/projects'

const searchSchema = z.object({
  query: z.string().trim().max(80).catch('').optional(),
  tag: z.enum(['all', ...projectTags]).catch('all').optional(),
  category: z.enum(['all', 'backend', 'dotnet', 'cloud']).catch('all').optional(),
})

export const Route = createFileRoute('/en/')({
  ssr: true,
  validateSearch: searchSchema,
  loader: () => ({
    projects: listProjects({ data: { query: '', tag: 'all', category: 'all', locale: 'en' } }),
    availability: getAvailability({ data: 'en' }),
  }),
  head: () => ({
    meta: [
      { title: 'Vincent Verboven — Backend Software Developer' },
      {
        name: 'description',
        content: 'Vincent Verboven builds backend software with Go, .NET and modern cloud technologies.',
      },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  const search = Route.useSearch()
  const { projects, availability } = Route.useLoaderData()
  const navigate = Route.useNavigate()

  return (
    <HomePageView
      locale="en"
      search={search}
      projects={projects}
      availability={availability}
      onFilterChange={({ query, tag }) =>
        navigate({
          search: (previous) => ({
            ...previous,
            query: query || undefined,
            tag: tag === 'all' ? undefined : tag,
            category: undefined,
          }),
          hash: 'work',
        })
      }
    />
  )
}
