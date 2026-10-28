import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  ssr: true,
  head: () => ({
    meta: [
      { title: 'About — Vincent Verboven' },
      {
        name: 'description',
        content:
          'Vincent Verboven is a backend software developer who builds scalable, maintainable, and efficient systems.',
      },
    ],
  }),
  component: AboutPage,
})

function AboutPage() {
  return (
    <main className="page-width content-page">
      <p className="eyebrow">About me</p>
      <h1>Turning ideas into<br /><em>reliable backend systems.</em></h1>
      <div className="about-layout">
        <div className="about-intro">
          <p className="lead">
            I’m Vincent Verboven, a backend developer who enjoys building
            scalable, maintainable, and efficient systems.
          </p>
          <p>
            I work primarily with .NET, C#, Go, and modern cloud technologies.
            I value clean code, practical solutions, and software that stays
            reliable as it grows.
          </p>
          <Link to="/contact" className="button button-dark">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
        <aside className="about-aside">
          <p className="eyebrow">What I bring</p>
          <ul>
            <li>Clean, maintainable code</li>
            <li>Scalable system design</li>
            <li>Practical problem solving</li>
            <li>Modern cloud technologies</li>
          </ul>
        </aside>
      </div>
    </main>
  )
}
