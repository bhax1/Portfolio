import { Card, ContribGrid, PixelIcon } from '../components'
import { profile, navItems, socials } from '../data'

const HI = { 2: ['1.1', '1.1', '111', '1.1', '1.1'], 6: ['111', '.1.', '.1.', '.1.', '111'], 10: ['1', '1', '1', '.', '1'] }
const COMMENT = '// built with flat colors, pixels & way too many commits'

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <Card cmd="exit" status="THANKS FOR VISITING" bodyClassName="footer-body">
        <div className="footer-copy">
          <p className="footer-title">Always building.</p>
          <p className="footer-sub">Open to collaborations &amp; new ideas — say hi.</p>
          <p className="footer-comment">
            {COMMENT}
            <span className="caret" />
          </p>
        </div>
        <ContribGrid cols={13} seed={99} pattern={HI} className="footer-hi" label="Contribution grid spelling HI!" />
      </Card>

      <div className="footer-bar">
        <nav className="footer-nav" aria-label="Footer">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label.toLowerCase()}</a>
          ))}
          {socials.map((s) => (
            <a key={s.key} href={s.url} target="_blank" rel="noopener noreferrer">{s.label.toLowerCase()}</a>
          ))}
        </nav>
        <p className="footer-made">
          © {new Date().getFullYear()} {profile.handle} · made with <PixelIcon name="heart" size={2} className="heart" /> in {profile.country}
        </p>
      </div>
    </div>
  </footer>
)

export default Footer
