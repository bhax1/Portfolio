import { motion } from 'framer-motion'

import { Card, ContribGrid, Legend, PixelIcon, PixelWord } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { profile, hero, linkCards } from '../data'

const ease = [0.16, 1, 0.3, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease }
})

const Hero = ({ setActiveSection }) => {
  useActiveSection('home', setActiveSection)

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <motion.div {...rise(0)}>
          <Card cmd="whoami" status={hero.status} dot className="hero-card" bodyClassName="hero-body">
            <div className="hero-top">
              <div className="hero-mark">
                <p className="hero-hello">
                  {hero.pretitle}
                </p>
                <PixelWord text={profile.handle} />
              </div>

              <div className="hero-grid">
                <ContribGrid cols={17} seed={1337} />
                <Legend />
              </div>
            </div>

            <h1 className="hero-title">{hero.subtitle}</h1>
            <p className="hero-desc">{hero.description}</p>

            <div className="hero-foot">
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {hero.primaryCta} <span aria-hidden="true">→</span>
                </a>
                <a href="#contact" className="btn btn-ghost">
                  {hero.secondaryCta}
                </a>
              </div>
              <p className="hero-loc">
                <PixelIcon name="pin" size={2} /> {profile.location}
              </p>
            </div>
          </Card>
        </motion.div>

        <div className="link-cards">
          {linkCards.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
              {...rise(0.15 + i * 0.07)}
            >
              <span className="link-icon">
                <PixelIcon name={link.icon} size={4} />
              </span>
              <span className="link-text">
                <strong>{link.label}</strong>
                <span>{link.sub}</span>
              </span>
              <PixelIcon name="arrow" size={3} className="link-arrow" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
