import { createFileRoute } from '@tanstack/react-router'
import ContactPageView from '../components/ContactPageView'

export const Route = createFileRoute('/en/contact')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'Contact — Vincent Verboven' },
      {
        name: 'description',
        content: 'Get in touch with Vincent Verboven about backend software, cloud and development opportunities.',
      },
    ],
  }),
  component: () => <ContactPageView locale="en" />,
})
