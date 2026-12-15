import { createFileRoute, redirect } from '@tanstack/react-router'
import { localizedPath } from '../i18n'

export const Route = createFileRoute('/projects/$slug')({
  ssr: true,
  beforeLoad: ({ params }) => {
    throw redirect({
      href: localizedPath('nl', `/projecten/${encodeURIComponent(params.slug)}`),
      statusCode: 301,
    })
  },
})
