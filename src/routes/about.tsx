import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  ssr: true,
  beforeLoad: () => {
    throw redirect({ href: '/over-mij', statusCode: 301 })
  },
})
