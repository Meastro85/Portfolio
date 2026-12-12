import { copy, localizedPath, type Locale } from '../i18n'

export default function AboutPageView({ locale }: { locale: Locale }) {
  const text = copy[locale].about

  return (
    <main className="page-width content-page">
      <p className="eyebrow">{text.label}</p>
      <h1>{text.title}</h1>
      <div className="about-layout">
        <div className="about-intro">
          <p className="lead">{text.lead}</p>
          <p>{text.body}</p>
          <a href={localizedPath(locale, '/contact')} className="button button-dark">
            {text.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
        <aside className="about-aside">
          <p className="eyebrow">{text.bring}</p>
          <ul>
            {text.strengths.map((strength) => <li key={strength}>{strength}</li>)}
          </ul>
        </aside>
      </div>
    </main>
  )
}
