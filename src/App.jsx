import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Hero, About, Skills, Projects, Journey, Contact, Footer } from './sections'
import { Navbar } from './components'
import './App.css'

// The theme follows the viewer's system (light/dark) setting, live.
// Clicking the toggle overrides it; picking the same theme as the system
// again clears the override, so the site goes back to following the system.
const CHOICE_KEY = 'theme-choice'
const media = window.matchMedia?.('(prefers-color-scheme: dark)')
const systemTheme = () => (media?.matches ? 'dark' : 'light')

const storage = {
  get: () => {
    try {
      localStorage.removeItem('theme') // old key that always pinned the theme
      return localStorage.getItem(CHOICE_KEY)
    } catch {
      return null
    }
  },
  set: (value) => {
    try {
      if (value) localStorage.setItem(CHOICE_KEY, value)
      else localStorage.removeItem(CHOICE_KEY)
    } catch {
      /* storage unavailable */
    }
  }
}

function App() {
  const [system, setSystem] = useState(systemTheme)
  const [choice, setChoice] = useState(storage.get)
  const [activeSection, setActiveSection] = useState('home')
  const theme = choice ?? system

  useEffect(() => {
    if (!media) return
    const onChange = () => setSystem(systemTheme())
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const override = next === system ? null : next
    setChoice(override)
    storage.set(override)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container">
        <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />

        <main>
          <Hero setActiveSection={setActiveSection} />
          <About setActiveSection={setActiveSection} />
          <Skills setActiveSection={setActiveSection} />
          <Projects setActiveSection={setActiveSection} />
          <Journey setActiveSection={setActiveSection} />
          <Contact setActiveSection={setActiveSection} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
