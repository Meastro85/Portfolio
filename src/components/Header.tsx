import { useRouterState } from '@tanstack/react-router'
import logoMark from '../../assets/logo-mark.svg?url'
import { canonicalPath, copy, getLocale, localizedPath, type Locale } from '../i18n'

export default function Header() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getLocale(pathname)
  const text = copy[locale].nav

  function changeLanguage(nextLocale: Locale) {
    const currentLocale = getLocale(window.location.pathname)
    const pagePath = canonicalPath(currentLocale, window.location.pathname)

    window.location.assign(
      `${localizedPath(nextLocale, pagePath)}${window.location.search}${window.location.hash}`,
    )
  }

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label={locale === 'nl' ? 'Hoofdnavigatie' : 'Main navigation'}>
        <a href={localizedPath(locale, '/')} className="brand">
          <img src={logoMark} alt="Vincent Verboven" />
        </a>
        <div className="nav-links">
          <a href={localizedPath(locale, '/')} className="nav-link">{text.home}</a>
          <a href={`${localizedPath(locale, '/')}#work`} className="nav-link">{text.projects}</a>
          <a href={localizedPath(locale, '/about')} className="nav-link">{text.about}</a>
          <a href={localizedPath(locale, '/contact')} className="nav-link">{text.contact}</a>
        </div>
        <div className="nav-actions">
          <label className="language-select">
            <span className="sr-only">{text.language}</span>
            <select
              value={locale}
              onChange={(event) => {
                const nextLocale = event.currentTarget.value
                if (nextLocale === 'nl' || nextLocale === 'en') {
                  changeLanguage(nextLocale)
                }
              }}
            >
              <option value="nl">NL</option>
              <option value="en">EN</option>
            </select>
          </label>
          <a href={localizedPath(locale, '/contact')} className="button button-primary nav-cta">
            {text.cta}
          </a>
        </div>
      </nav>
    </header>
  )
}
