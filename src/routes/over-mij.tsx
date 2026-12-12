import { createFileRoute } from '@tanstack/react-router'
import AboutPageView from '../components/AboutPageView'

export const Route = createFileRoute('/over-mij')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'Over mij — Vincent Verboven' },
      {
        name: 'description',
        content: 'Vincent Verboven is backendontwikkelaar en bouwt schaalbare, onderhoudbare en efficiënte systemen.',
      },
    ],
  }),
  component: () => <AboutPageView locale="nl" />,
})
