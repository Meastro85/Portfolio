import { z } from 'zod'

const categories = ['backend', 'dotnet', 'cloud'] as const
export const projectTags = [
  'Go',
  'Backend',
  'AI',
  '.NET',
  'C#',
  'Angular',
  'Kubernetes',
] as const

export type ProjectTag = (typeof projectTags)[number]

const projectSearchSchema = z.object({
  query: z.string().trim().max(80).catch('').default(''),
  tag: z.enum(['all', ...projectTags]).catch('all').default('all'),
  category: z.enum(['all', ...categories]).catch('all').default('all'),
})
const localizedProjectSearchSchema = projectSearchSchema.extend({
  locale: z.enum(['en', 'nl']).default('en'),
})
const projectSlugSchema = z.string().regex(/^[a-z0-9-]+$/)
const projectRequestSchema = z.object({
  slug: projectSlugSchema,
  locale: z.enum(['en', 'nl']).default('en'),
})
const localeSchema = z.enum(['en', 'nl'])

export type ProjectCategory = (typeof categories)[number]

export type Project = {
  slug: string
  title: string
  summary: string
  category: ProjectCategory
  color: string
  monogram: string
  logo?: string
  logoGlowColor?: string
  githubUrl?: string
  websiteUrl?: string
  tags: ProjectTag[]
  details: string[]
  stack: string[]
  translations?: {
    nl: {
      summary: string
      details: string[]
      stack: string[]
    }
  }
}

const projects: Project[] = [
  {
    slug: 'golem',
    title: 'Golem',
    summary: 'Go MCP server for a personal AI desk companion.',
    category: 'backend',
    color: 'golem',
    monogram: 'Golem',
    logo: `${import.meta.env.BASE_URL}assets/projects/Golem.svg`,
    logoGlowColor: 'rgba(69, 70, 63, 0.65)',
    githubUrl: 'https://github.com/Meastro85/Golem',
    tags: ['Go', 'Backend', 'AI'],
    details: [
      'I started Golem as the foundation for an AI desk companion built with technology I design and write myself. Golem is a Go-based MCP server intended to connect that assistant with its tools.',
      'I chose Go because I enjoy developing with it, and I want to explore whether a Go implementation can run more efficiently than a comparable C# MCP server environment. That efficiency is a goal, not a benchmarked result.',
      'The project is still in development. Its biggest challenge so far has been designing the MCP server itself and the foundation the assistant will rely on.',
    ],
    stack: ['Go', 'MCP', 'AI'],
    translations: {
      nl: {
        summary: 'MCP-server in Go voor een persoonlijke AI-assistent.',
        details: [
          'Ik ben met Golem begonnen als basis voor een AI-assistent voor mijn bureau, gebouwd met technologie die ik zelf ontwerp en schrijf. Golem is een MCP-server in Go die de assistent met zijn tools moet verbinden.',
          'Ik koos voor Go omdat ik graag ermee ontwikkel. Ik wil onderzoeken of een Go-implementatie efficiënter kan draaien dan een vergelijkbare C#-MCP-serveromgeving. Die efficiëntie is een doel, geen gemeten resultaat.',
          'Het project is nog in ontwikkeling. De grootste uitdaging tot nu toe is het ontwerpen van de MCP-server en de basis waarop de assistent zal steunen.',
        ],
        stack: ['Go', 'MCP', 'AI'],
      },
    },
  },
  {
    slug: 'jump',
    title: 'Jump',
    summary: 'C# dependency-injection framework inspired by Java Spring.',
    category: 'dotnet',
    color: 'jump',
    monogram: 'Jump',
    githubUrl: 'https://github.com/Meastro85/Jump',
    tags: ['.NET', 'C#', 'Backend'],
    details: [
      'Jump began as a school project: build a dependency-injection framework in C#, taking inspiration from Java Spring.',
      'I worked on attribute-based service registration and how registered objects are stored. Designing those pieces gave me hands-on experience with the internals behind dependency injection.',
      'The project is currently on hold. Its focus was learning and exploring framework design rather than delivering a production library.',
    ],
    stack: ['.NET', 'C#', 'Dependency injection'],
    translations: {
      nl: {
        summary: 'Dependency-injectionframework in C#, geïnspireerd door Java Spring.',
        details: [
          'Jump begon als schoolproject: een dependency-injectionframework bouwen in C#, geïnspireerd door Java Spring.',
          'Ik werkte aan service-registratie met attributen en aan de manier waarop geregistreerde objecten worden bijgehouden. Het ontwerpen van die onderdelen gaf me praktische ervaring met de werking van dependency injection.',
          'Het project staat momenteel on hold. De focus lag op leren en het verkennen van frameworkontwerp, niet op het opleveren van een productiebibliotheek.',
        ],
        stack: ['.NET', 'C#', 'Dependency injection'],
      },
    },
  },
  {
    slug: 'k10s',
    title: 'K10s',
    summary: 'Kubernetes web UI built with Go Gin and Angular.',
    category: 'cloud',
    color: 'k10s',
    monogram: 'K10s',
    logo: `${import.meta.env.BASE_URL}assets/projects/k10s.png`,
    logoGlowColor: 'rgba(133, 208, 255, 0.65)',
    githubUrl: 'https://github.com/EliasDeHondt/K10s',
    websiteUrl: 'https://eliasdehondt.github.io/K10s/',
    tags: ['Go', 'Angular', 'Kubernetes'],
    details: [
      'K10s started as a school innovation project: research Kubernetes and build a useful way to interact with it.',
      'As a co-owner, I wrote the entire Go backend and contributed to the Angular frontend and deployment work. The biggest challenge was working with the Kubernetes Go package, which had very little documentation.',
      'In our use, K10s has performed well on Kubernetes with low resource use and fast responses. These are qualitative observations; no benchmark figures are included here.',
    ],
    stack: ['Go', 'Gin', 'Angular', 'Kubernetes'],
    translations: {
      nl: {
        summary: 'Webinterface voor Kubernetes, gebouwd met Go Gin en Angular.',
        details: [
          'K10s begon als innovatieproject op school: Kubernetes onderzoeken en een praktische manier bouwen om ermee te werken.',
          'Als mede-eigenaar schreef ik de volledige backend in Go en hielp ik mee aan de Angular-frontend en de deployment. De grootste uitdaging was werken met het Kubernetes Go-pakket, dat nauwelijks documentatie had.',
          'In ons gebruik presteert K10s goed op Kubernetes, met een laag resourcegebruik en snelle reacties. Dit zijn kwalitatieve observaties; hier zijn geen benchmarkcijfers opgenomen.',
        ],
        stack: ['Go', 'Gin', 'Angular', 'Kubernetes'],
      },
    },
  },
]

export function listProjects(input: unknown) {
  const data = localizedProjectSearchSchema.parse(input)
  const query = data.query.toLocaleLowerCase()

  return projects.map((project) => localizeProject(project, data.locale)).filter((project) => {
    const matchesCategory =
      data.category === 'all' || project.category === data.category
    const matchesTag =
      data.tag === 'all' || project.tags.includes(data.tag)
    const matchesQuery =
      query.length === 0 ||
      `${project.title} ${project.summary} ${project.tags.join(' ')}`
        .toLocaleLowerCase()
        .includes(query)

    return matchesCategory && matchesTag && matchesQuery
  })
}

export function getProject(input: unknown) {
  const data = projectRequestSchema.parse(input)
  const project = projects.find((project) => project.slug === data.slug)
  return project ? localizeProject(project, data.locale) : null
}

function localizeProject(project: Project, locale: 'en' | 'nl'): Project {
  const translation = locale === 'nl' ? project.translations?.nl : undefined
  return translation ? { ...project, ...translation } : project
}

export async function getAvailability(input: unknown) {
  const locale = localeSchema.parse(input)
  const env = import.meta.env.SSR
    ? (await import('node:process')).env
    : {
        PORTFOLIO_AVAILABILITY: import.meta.env.PORTFOLIO_AVAILABILITY,
        PORTFOLIO_AVAILABILITY_NL: import.meta.env.PORTFOLIO_AVAILABILITY_NL,
        PORTFOLIO_AVAILABILITY_EN: import.meta.env.PORTFOLIO_AVAILABILITY_EN,
      }
  const localizedValue = (
    locale === 'nl'
      ? env.PORTFOLIO_AVAILABILITY_NL
      : env.PORTFOLIO_AVAILABILITY_EN
  )?.trim()

  return localizedValue ||
    env.PORTFOLIO_AVAILABILITY?.trim() ||
    (locale === 'nl'
      ? 'Beschikbaarheid onbekend. Neem contact op voor meer informatie.'
      : 'Unknown availability. Please contact me for more information.')
}
