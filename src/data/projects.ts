import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const categories = ['backend', 'dotnet', 'cloud'] as const
const projectSearchSchema = z.object({
  query: z.string().trim().max(80).catch('').default(''),
  category: z.enum(['all', ...categories]).catch('all').default('all'),
})
const projectSlugSchema = z.string().regex(/^[a-z0-9-]+$/)

export type ProjectCategory = (typeof categories)[number]

export type Project = {
  slug: string
  title: string
  summary: string
  category: ProjectCategory
  color: string
  monogram: string
  tags: string[]
  details: string[]
  stack: string[]
}

const projects: Project[] = [
  {
    slug: 'golem',
    title: 'Golem',
    summary: 'Go semantic kernel with reflection and explicit registration.',
    category: 'backend',
    color: 'golem',
    monogram: 'G',
    tags: ['Go', 'Backend', 'AI'],
    details: [
      'A semantic kernel built in Go, bringing reflection and explicit registration together for a clear, extensible developer experience.',
      'The project explores practical foundations for connecting backend applications with AI capabilities.',
    ],
    stack: ['Go', 'Backend', 'AI'],
  },
  {
    slug: 'jump',
    title: 'Jump',
    summary: 'Attribute-based .NET DI container for flexible dependency injection.',
    category: 'dotnet',
    color: 'jump',
    monogram: 'DI',
    tags: ['.NET', 'C#', 'Backend'],
    details: [
      'An attribute-based dependency injection container for .NET, built to make service registration explicit and flexible.',
      'Jump focuses on keeping dependency setup easy to understand while supporting the needs of larger applications.',
    ],
    stack: ['.NET', 'C#', 'Dependency injection'],
  },
  {
    slug: 'k10s',
    title: 'K10s',
    summary: 'Kubernetes web UI built with Go Gin and Angular.',
    category: 'cloud',
    color: 'k10s',
    monogram: 'K10s',
    tags: ['Go', 'Angular', 'Kubernetes'],
    details: [
      'A web-based Kubernetes interface that brings cluster operations into a clear, accessible dashboard.',
      'The application combines a Go Gin backend with an Angular frontend to make everyday Kubernetes workflows easier to navigate.',
    ],
    stack: ['Go', 'Gin', 'Angular', 'Kubernetes'],
  },
]

export const listProjects = createServerFn({ method: 'GET' })
  .validator((input: unknown) => projectSearchSchema.parse(input))
  .handler(async ({ data }) => {
    const query = data.query.toLocaleLowerCase()

    return projects.filter((project) => {
      const matchesCategory =
        data.category === 'all' || project.category === data.category
      const matchesQuery =
        query.length === 0 ||
        `${project.title} ${project.summary} ${project.tags.join(' ')}`
          .toLocaleLowerCase()
          .includes(query)

      return matchesCategory && matchesQuery
    })
  })

export const getProject = createServerFn({ method: 'GET' })
  .validator((input: unknown) =>
    z.object({ slug: projectSlugSchema }).parse(input),
  )
  .handler(async ({ data }) => {
    return projects.find((project) => project.slug === data.slug) ?? null
  })

export const getAvailability = createServerFn({ method: 'GET' }).handler(
  async () =>
    (await import('node:process')).env.PORTFOLIO_AVAILABILITY?.trim() ||
    'Open to new opportunities',
)
