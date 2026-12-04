import { motion } from 'framer-motion'

import { Card, PixelIcon, Reveal, SectionHead, TechPill } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { skills } from '../data'

// One entry per group in data/skills.js
const GROUPS = {
  languages: { label: 'Languages', icon: 'code' },
  frameworks: { label: 'Frameworks & UI', icon: 'web' },
  backend: { label: 'Data & Backend', icon: 'data' },
  tools: { label: 'Tools', icon: 'terminal' }
}

const Skills = ({ setActiveSection }) => {
  useActiveSection('skills', setActiveSection)

  const groups = Object.entries(skills).map(([key, items], i) => ({
    key,
    items,
    n: i + 1,
    ...(GROUPS[key] ?? { label: key, icon: 'code' })
  }))
  const total = groups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHead path="skills" title="Tech stack" />
        </Reveal>

        <Reveal delay={0.05}>
          <Card cmd="ls ./stack" status={`${total} TOOLS`}>
            <div className="dist-bar" aria-hidden="true">
              {groups.map((g, i) => (
                <motion.span
                  key={g.key}
                  className={`dist-seg g${g.n}`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  style={{ flexGrow: g.items.length }}
                />
              ))}
            </div>
            <ul className="dist-legend">
              {groups.map((g) => (
                <li key={g.key}>
                  <i className={`dist-dot g${g.n}`} />
                  {g.label}
                  <span>{((g.items.length / total) * 100).toFixed(1)}%</span>
                </li>
              ))}
            </ul>

            <div className="bento">
              {groups.map((g) => (
                <div key={g.key} className={`bento-cell g${g.n}`}>
                  <div className="bento-head">
                    <PixelIcon name={g.icon} size={3} />
                    <h3>{g.label}</h3>
                    <span className="bento-count">{g.items.length}</span>
                  </div>
                  <div className="pill-row">
                    {g.items.map((item) => (
                      <TechPill key={item.name} name={item.name} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default Skills
