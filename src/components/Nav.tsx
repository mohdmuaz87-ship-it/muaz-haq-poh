import { NavLink } from 'react-router-dom'
import { site } from '../data/site'

export function Nav() {
  return (
    <nav className="site-nav" aria-label="Primary">
      <NavLink to="/" className="nav-brand">
        {site.name}
      </NavLink>
      <div className="nav-links">
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/numbers">Numbers</NavLink>
        <NavLink to="/services">Services</NavLink>
      </div>
      <div className="nav-mobile">
        <NavLink to="/insights">Insights</NavLink>
        <NavLink to="/numbers">Numbers</NavLink>
        <NavLink to="/services">Services</NavLink>
      </div>
      <NavLink to="/contact" className="nav-cta">
        WhatsApp me
      </NavLink>
    </nav>
  )
}
