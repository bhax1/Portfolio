import { Card, Reveal, SectionHead, TechPill } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { profile, about } from '../data'

// Renders **bold** segments of a string as <strong>.
const renderRich = (text) =>
  text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

const About = ({ setActiveSection }) => {
  useActiveSection('about', setActiveSection)

  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHead path="about" title="About me" />
        </Reveal>

        <Reveal delay={0.05}>
          <Card cmd="cat about.md" status="README" bodyClassName="about-body">
            <div className="about-text">
              <p className="md-h"># {profile.handle}</p>
              {about.paragraphs.map((p, i) => (
                <p key={i}>{renderRich(p)}</p>
              ))}

              <p className="md-h md-h2">## {about.languagesTitle}</p>
              <div className="pill-row">
                {about.languages.map((lang) => (
                  <TechPill key={lang} name={lang} />
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default About
