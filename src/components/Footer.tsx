import { Link } from '@tanstack/react-router'
import monochromeLogo from '../../assets/logo-mark-monochrome.svg?url'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">
        <img src={monochromeLogo} alt="" />
        <span>Vincent Verboven</span>
      </Link>
      <p>© 2025 Vincent Verboven. All rights reserved.</p>
    </footer>
  )
}
