import { createFileRoute } from '@tanstack/react-router'
import ContactPageView from '../components/ContactPageView'

export const Route = createFileRoute('/contact')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'Contact — Vincent Verboven' },
      {
        name: 'description',
        content: 'Neem contact op met Vincent Verboven over backendsoftware, cloud en ontwikkelopdrachten.',
      },
    ],
  }),
  component: () => <ContactPageView locale="nl" />,
})
