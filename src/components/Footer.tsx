import { Link } from '@tanstack/react-router'
import monochromeLogo from '../../assets/logo-mark-monochrome.svg?url'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">
        <img src={monochromeLogo} alt="" />
        <span>Vincent Verboven</span>
      </Link>
      <p>© {currentYear} Vincent Verboven. All rights reserved.</p>
    </footer>
  )
}
