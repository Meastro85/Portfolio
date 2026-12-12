import {
  createRouter as createTanStackRouter,
  useRouterState,
} from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { copy, getLocale, localizedPath } from './i18n'

function NotFound() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getLocale(pathname)
  const text = copy[locale].notFound

  return (
    <main className="page-width content-page">
      <p className="eyebrow">{text.label}</p>
      <h1>{text.title}</h1>
      <p className="lead">{text.body}</p>
      <a href={localizedPath(locale, '/')} className="button button-primary">
        {text.back}
      </a>
    </main>
  )
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: NotFound,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
