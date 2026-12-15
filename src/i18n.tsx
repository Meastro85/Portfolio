export type Locale = 'en' | 'nl'

function withoutBasePath(pathname: string) {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')
  if (!basePath) return pathname
  if (pathname === basePath) return '/'
  return pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname
}

export function getLocale(pathname: string): Locale {
  pathname = withoutBasePath(pathname)
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'nl'
}

export function canonicalPath(locale: Locale, pathname: string) {
  pathname = withoutBasePath(pathname)
  const path =
    locale === 'en'
      ? pathname.replace(/^\/en(?=\/|$)/, '') || '/'
      : pathname

  if (locale === 'nl') {
    if (path === '/over-mij') return '/about'
    if (path === '/projecten' || path.startsWith('/projecten/')) {
      return path.replace(/^\/projecten(?=\/|$)/, '/projects')
    }
  }

  return path
}

export function localizedPath(locale: Locale, path: string) {
  let localized = path

  if (locale === 'nl') {
    if (path === '/about') localized = '/over-mij'
    if (path === '/projects' || path.startsWith('/projects/')) {
      localized = path.replace(/^\/projects(?=\/|$)/, '/projecten')
    }
  }

  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const prefix = `${basePath}${locale === 'en' ? '/en' : ''}`
  if (localized !== '/') return `${prefix}${localized}`
  if (basePath) return `${prefix}/`
  return prefix || '/'
}

export const copy = {
  en: {
    nav: { home: 'Home', projects: 'Projects', about: 'About', contact: 'Contact', cta: 'Get in touch', language: 'Language' },
    home: {
      role: 'Go & .NET Backend Developer',
      hero: 'I build backend projects with Go and .NET, from a Go-based MCP server to a C# dependency-injection framework and a Kubernetes dashboard.',
      viewProjects: 'View projects',
      aboutLabel: 'About me',
      aboutTitle: <>Turning ideas into<br />reliable backend systems.</>,
      aboutSummary: 'I’m Vincent Verboven, a backend developer who enjoys building scalable, maintainable and efficient systems. I work primarily with .NET, C#, Go and modern cloud technologies.',
      moreAbout: 'More about me',
      skillsLabel: 'Skills',
      skillsTitle: 'Technologies I work with',
      featured: 'Featured projects',
      projectsTitle: 'Some things I’ve built',
      viewAll: 'View all projects',
      search: 'Find a project',
      filterLabel: 'Filter projects by tag',
      allProjects: 'All projects',
      filter: 'Filter',
      empty: 'No projects match those filters. Try another search.',
      checking: 'Checking availability',
      getInTouch: 'Get in touch',
      ctaTitle: 'Let’s build something great.',
      ctaSummary: <>I’m open to new opportunities, collaborations<br className="desktop-break" /> or just a good tech chat.</>,
      sendMessage: 'Send me a message',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email Vincent',
      strengths: [
        ['Clean Code', 'Maintainable, readable, and well-structured code.'],
        ['Scalable Systems', 'Designed for growth and long-term stability.'],
        ['Problem Solving', 'Turning complex problems into simple solutions.'],
        ['Modern Tech', '.NET, Go, Docker, Kubernetes, Cloud & more.'],
      ],
    },
    about: {
      label: 'About me',
      title: <>Turning ideas into<br /><em>reliable backend systems.</em></>,
      lead: 'I’m Vincent Verboven, a backend developer who enjoys building scalable, maintainable, and efficient systems.',
      body: 'I work primarily with .NET, C#, Go, and modern cloud technologies. I value clean code, practical solutions, and software that stays reliable as it grows.',
      cta: 'Get in touch',
      bring: 'What I bring',
      strengths: ['Clean, maintainable code', 'Scalable system design', 'Practical problem solving', 'Modern cloud technologies'],
    },
    contact: {
      label: 'Get in touch',
      title: <>Let’s build<br /><em>something great.</em></>,
      lead: 'I’m open to new opportunities, collaborations, or just a good tech chat. Send a message and tell me what you’re working on.',
      email: 'Open email app',
      emailNote: '',
      back: 'Back to selected work',
    },
    project: {
      back: 'All projects',
      featured: 'Featured project',
      story: 'Project story',
      focus: 'Focus',
      github: 'View on GitHub',
      website: 'Visit project',
      notFoundLabel: 'Project not found',
      notFoundTitle: <>This one may have <em>moved on.</em></>,
    },
    notFound: {
      label: 'Page not found',
      title: 'This page doesn’t exist.',
      body: 'The address may be incorrect, or the page may have moved.',
      back: 'Back to home',
    },
    footer: 'All rights reserved.',
  },
  nl: {
    nav: { home: 'Home', projects: 'Projecten', about: 'Over mij', contact: 'Contact', cta: 'Neem contact op', language: 'Taal' },
    home: {
      role: 'Go & .NET backendontwikkelaar',
      hero: 'Ik bouw backendprojecten met Go en .NET: van een MCP-server in Go tot een dependency-injectionframework in C# en een Kubernetes-dashboard.',
      viewProjects: 'Bekijk projecten',
      aboutLabel: 'Over mij',
      aboutTitle: <>Ideeën omzetten in<br />betrouwbare backendsystemen.</>,
      aboutSummary: 'Ik ben Vincent Verboven, backendontwikkelaar met een passie voor schaalbare, onderhoudbare en efficiënte systemen. Ik werk vooral met .NET, C#, Go en moderne cloudtechnologie.',
      moreAbout: 'Meer over mij',
      skillsLabel: 'Vaardigheden',
      skillsTitle: 'Technologieën waarmee ik werk',
      featured: 'Uitgelichte projecten',
      projectsTitle: 'Projecten die ik heb gebouwd',
      viewAll: 'Bekijk alle projecten',
      search: 'Zoek een project',
      filterLabel: 'Filter projecten op tag',
      allProjects: 'Alle projecten',
      filter: 'Filter',
      empty: 'Geen projecten gevonden. Probeer een andere zoekopdracht.',
      checking: 'Beschikbaarheid controleren',
      getInTouch: 'Contact',
      ctaTitle: 'Samen iets moois bouwen.',
      ctaSummary: <>Ik sta open voor nieuwe kansen, samenwerkingen<br className="desktop-break" /> of gewoon een goed technisch gesprek.</>,
      sendMessage: 'Stuur me een bericht',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'E-mail Vincent',
      strengths: [
        ['Nette code', 'Onderhoudbare, leesbare en goed gestructureerde code.'],
        ['Schaalbare systemen', 'Ontworpen om mee te groeien en stabiel te blijven.'],
        ['Probleemoplossing', 'Complexe problemen vertalen naar praktische oplossingen.'],
        ['Moderne technologie', '.NET, Go, Docker, Kubernetes, cloud en meer.'],
      ],
    },
    about: {
      label: 'Over mij',
      title: <>Ideeën omzetten in<br /><em>betrouwbare backendsystemen.</em></>,
      lead: 'Ik ben Vincent Verboven, backendontwikkelaar met een passie voor schaalbare, onderhoudbare en efficiënte systemen.',
      body: 'Ik werk vooral met .NET, C#, Go en moderne cloudtechnologie. Ik hecht waarde aan nette code, praktische oplossingen en software die betrouwbaar blijft terwijl ze groeit.',
      cta: 'Neem contact op',
      bring: 'Wat ik meebreng',
      strengths: ['Onderhoudbare code', 'Schaalbaar systeemontwerp', 'Praktisch problemen oplossen', 'Moderne cloudtechnologie'],
    },
    contact: {
      label: 'Contact',
      title: <>Samen iets<br /><em>moois bouwen.</em></>,
      lead: 'Ik sta open voor nieuwe kansen, samenwerkingen of gewoon een goed technisch gesprek. Stuur me een bericht en vertel waar je aan werkt.',
      email: 'Open je e-mailapp',
      emailNote: '',
      back: 'Terug naar mijn projecten',
    },
    project: {
      back: 'Alle projecten',
      featured: 'Uitgelicht project',
      story: 'Het projectverhaal',
      focus: 'Technologieën',
      github: 'Bekijk op GitHub',
      website: 'Bekijk project',
      notFoundLabel: 'Project niet gevonden',
      notFoundTitle: <>Dit project is mogelijk <em>verplaatst.</em></>,
    },
    notFound: {
      label: 'Pagina niet gevonden',
      title: 'Deze pagina bestaat niet.',
      body: 'Controleer het webadres; de pagina is mogelijk verplaatst.',
      back: 'Terug naar home',
    },
    footer: 'Alle rechten voorbehouden.',
  },
} as const
