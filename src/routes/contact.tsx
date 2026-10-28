import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'Contact — Vincent Verboven' },
      {
        name: 'description',
        content: 'Get in touch with Vincent Verboven about backend software, cloud, and development opportunities.',
      },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <main className="page-width content-page contact-page">
      <p className="eyebrow">Get in touch</p>
      <h1>Let’s build<br /><em>something great.</em></h1>
      <p className="lead">
        I’m always open for new opportunities, collaborations, or just a good
        tech chat. Send a message and tell me what you’re working on.
      </p>
      <a className="contact-email" href="mailto:">
        Open email app <span aria-hidden="true">→</span>
      </a>
      <p className="contact-note">Add your email address to this link before publishing.</p>
      <Link to="/" hash="work" className="text-link">
        Back to selected work <span aria-hidden="true">↗</span>
      </Link>
    </main>
  )
}
