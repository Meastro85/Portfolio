import { Link } from '@tanstack/react-router'
import logoMark from '../../assets/logo-mark.svg?url'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <Link to="/" className="brand">
          <img src={logoMark} alt="Vincent Verboven" />
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Home
          </Link>
          <Link to="/" hash="work" className="nav-link">
            Projects
          </Link>
          <Link to="/about" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            About
          </Link>
          <Link to="/contact" className="nav-link" activeProps={{ className: 'nav-link is-active' }}>
            Contact
          </Link>
        </div>
        <div className="nav-actions">
          <ThemeToggle />
          <Link to="/contact" className="button button-primary nav-cta">
            Get in touch
          </Link>
        </div>
      </nav>
    </header>
  )
}
