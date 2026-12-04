import { techColor } from '../data'

const TechPill = ({ name }) => (
  <span className="tech-pill">
    <i className="tech-dot" style={{ background: techColor(name) }} />
    {name}
  </span>
)

export default TechPill
