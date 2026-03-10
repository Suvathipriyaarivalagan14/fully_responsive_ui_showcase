import type { ReactNode } from 'react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/breakpoints', label: 'Breakpoints' },
  { to: '/components', label: 'Components' },
  { to: '/showcase', label: 'Showcase' },
]

export default function Navbar({ rightSlot }: { rightSlot?: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="container headerInner">
        <div className="brand">
          <span className="brandMark" aria-hidden="true" />
          <span className="brandText">Fully Responsive UI Showcase</span>
        </div>

        <nav className="navLinks" aria-label="Primary">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}
              end={l.to === '/'}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="headerActions">
          <div className="headerRight">{rightSlot}</div>
          <button
            type="button"
            className="menuButton"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobileMenu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menuIcon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div id="mobileMenu" className="mobileMenu" data-open={open ? 'true' : 'false'}>
        <button
          type="button"
          className="mobileOverlay"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
        <div className="mobilePanel" aria-label="Mobile navigation">
          <div className="mobilePanelTop">
            <span className="mobilePanelTitle">Menu</span>
            <button type="button" className="iconButton" onClick={() => setOpen(false)} aria-label="Close">
              ✕
            </button>
          </div>
          <div className="mobileMenuInner">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => (isActive ? 'mobileNavLink active' : 'mobileNavLink')}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
