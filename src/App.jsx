import { useState, useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { Hero, About, Skills, Projects, Journey, Contact, Footer } from './sections'
import { Navbar } from './components'
import './App.css'

// Saved choice first, otherwise follow the OS setting.
const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable */
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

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
