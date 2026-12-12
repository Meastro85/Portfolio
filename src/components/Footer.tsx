import { useRouterState } from '@tanstack/react-router'
import monochromeLogo from '../../assets/logo-mark-monochrome.svg?url'
import { copy, getLocale, localizedPath } from '../i18n'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const locale = getLocale(pathname)

  return (
    <footer className="site-footer">
      <a href={localizedPath(locale, '/')} className="footer-brand">
        <img src={monochromeLogo} alt="" />
        <span>Vincent Verboven</span>
      </a>
      <p>© {currentYear} Vincent Verboven. {copy[locale].footer}</p>
    </footer>
  )
}
