import { createFileRoute } from '@tanstack/react-router'
import AboutPageView from '../components/AboutPageView'

export const Route = createFileRoute('/en/about')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'About — Vincent Verboven' },
      {
        name: 'description',
        content: 'Vincent Verboven is a backend developer building scalable, maintainable and efficient systems.',
      },
    ],
  }),
  component: () => <AboutPageView locale="en" />,
})
