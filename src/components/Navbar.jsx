import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

import ThemeToggle from './ThemeToggle'
import { navItems, profile } from '../data'

const Navbar = ({ activeSection, theme, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-brand-path">~/</span>
          {profile.handle}
          <span className="nav-caret" />
        </a>

        <div className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => {
            const active = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active ? 'active' : ''}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-label">{item.label.toLowerCase()}</span>
              </a>
            )
          })}
        </div>

        <div className="nav-actions">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            className={`menu-btn ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
