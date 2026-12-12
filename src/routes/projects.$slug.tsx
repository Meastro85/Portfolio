import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/projects/$slug')({
  ssr: true,
  beforeLoad: ({ params }) => {
    throw redirect({
      href: `/projecten/${encodeURIComponent(params.slug)}`,
      statusCode: 301,
    })
  },
})
