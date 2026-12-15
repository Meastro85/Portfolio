import { createFileRoute, redirect } from '@tanstack/react-router'
import { localizedPath } from '../i18n'

export const Route = createFileRoute('/about')({
  ssr: true,
  beforeLoad: () => {
    throw redirect({ href: localizedPath('nl', '/over-mij'), statusCode: 301 })
  },
})
