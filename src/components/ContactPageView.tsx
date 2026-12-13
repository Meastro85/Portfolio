import { copy, localizedPath, type Locale } from '../i18n'

export default function ContactPageView({ locale }: { locale: Locale }) {
  const text = copy[locale].contact

  return (
    <main className="page-width content-page contact-page">
      <p className="eyebrow">{text.label}</p>
      <h1>{text.title}</h1>
      <p className="lead">{text.lead}</p>
      <a className="contact-email" href="mailto:vincent.verboven85@gmail.com">
        {text.email} <span aria-hidden="true">→</span>
      </a>
      <p className="contact-note"></p>
      <a href={`${localizedPath(locale, '/')}#work`} className="text-link">
        {text.back} <span aria-hidden="true">↗</span>
      </a>
    </main>
  )
}
