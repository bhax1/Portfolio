import { Card, PixelIcon, Reveal, SectionHead, TechPill } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { projects } from '../data'

// A link counts only if it's a real URL ('' or '#' hides the button).
const hasLink = (url) => typeof url === 'string' && url.trim() !== '' && url.trim() !== '#'
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const Projects = ({ setActiveSection }) => {
  useActiveSection('projects', setActiveSection)

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <SectionHead path="projects" title="Things I've built" />
        </Reveal>

        <div className="project-list">
          {projects.map((p, i) => {
            const live = hasLink(p.demo)
            const status = live ? 'LIVE' : `PROJECT ${String(i + 1).padStart(2, '0')}`
            return (
              <Reveal key={p.title} delay={0.05}>
                <Card cmd={`open ./${slug(p.title)}`} status={status} dot={live} bodyClassName="project-body">
                  <div className="project-media">
                    {p.image ? (
                      <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                    ) : (
                      <div className="project-placeholder">
                        <PixelIcon name="game" size={6} />
                      </div>
                    )}
                  </div>

                  <div className="project-info">
                    <p className="project-index">
                      {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </p>
                    <h3>{p.title}</h3>
                    <p className="project-desc">{p.description}</p>
                    <div className="pill-row">
                      {p.tech.map((t) => (
                        <TechPill key={t} name={t} />
                      ))}
                    </div>

                    {(live || hasLink(p.code)) && (
                      <div className="project-links">
                        {live && (
                          <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                            Play / demo <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {hasLink(p.code) && (
                          <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                            <i className="fab fa-github" /> Source
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
