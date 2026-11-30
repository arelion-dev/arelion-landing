import React from "react"
import { Link } from "gatsby"
import useDomainTitle from "../hooks/use-domain-title"
import { trackLead, LEAD_METHOD } from "../hooks/use-track-event"
import { FOOTER_SERVICES } from "../data/footer-services"
import { ADDRESS, ADDRESS_LINE } from "../data/address"

const Layout = ({ children }) => {
  const displayTitle = useDomainTitle()

  return (
    <div className="global-wrapper">
      <header className="global-header">
        <div className="header-content">
          <Link className="header-link-home" to="/">
            {displayTitle}
          </Link>
          <nav className="blog-header-nav">
            <Link to="/" className="nav-pill">Home</Link>
            <a
              className="nav-pill nav-pill-primary"
              href="https://calendar.app.google/APH548vGrkmUiyqUA"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLead(LEAD_METHOD.booking, "nav")}
            >
              Book a call
            </a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <nav className="footer-nav footer-services" aria-label="Services">
          {FOOTER_SERVICES.map(s => (
            <Link key={s.to} to={s.to}>
              {s.label}
            </Link>
          ))}
        </nav>
        <nav className="footer-nav">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <address className="footer-address">
          &copy; {new Date().getFullYear()} {ADDRESS.legalName}, {ADDRESS_LINE}
        </address>
      </footer>
    </div>
  )
}

export default Layout
