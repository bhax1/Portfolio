import { Card, Reveal, SectionHead } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { education, experience } from '../data'

// Short fake commit hash so each entry reads like a `git log` line.
const hash = (s) => {
  let h = 2166136261
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}

const entries = [
  ...experience.map((e) => ({ ...e, kind: 'work' })),
  ...education.map((e) => ({ ...e, kind: 'edu' }))
]

const Journey = ({ setActiveSection }) => {
  useActiveSection('journey', setActiveSection)

  return (
    <section id="journey" className="section">
      <div className="container">
        <Reveal>
          <SectionHead path="journey" title="Journey" />
        </Reveal>

        <Reveal delay={0.05}>
          <Card cmd="git log --graph journey" status={`${entries.length} COMMITS`}>
            <ol className="git-log">
              {entries.map((e, i) => (
                <li key={e.title} className="commit">
                  <span className="commit-node" aria-hidden="true" />
                  <div className="commit-line">
                    <code className="commit-hash">{hash(e.title)}</code>
                    {i === 0 && <span className="ref ref-head">HEAD → main</span>}
                    <span className={`ref ref-${e.kind}`}>{e.kind === 'work' ? 'experience' : 'education'}</span>
                    <span className="commit-date">{e.period.replace(' - ', ' – ')}</span>
                  </div>
                  <h3 className="commit-title">{e.title}</h3>
                  <p className="commit-org">{e.institution}</p>
                  <ul className="commit-diff">
                    {e.details.map((d) => (
                      <li key={d}>
                        <span aria-hidden="true">+</span> {d}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default Journey
