import { Card, PixelIcon, Reveal, SectionHead } from '../components'
import useActiveSection from '../hooks/useActiveSection'
import { profile, socials, contact } from '../data'

const Contact = ({ setActiveSection }) => {
  useActiveSection('contact', setActiveSection)

  const links = [
    { label: 'Email', value: profile.email, url: `mailto:${profile.email}`, icon: 'fas fa-envelope' },
    ...socials.map((s) => ({ label: s.label, value: s.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), url: s.url, icon: s.icon })),
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHead path="contact" title={contact.heading} />
        </Reveal>

        <Reveal delay={0.05}>
          <Card cmd="./say-hi.sh" status="INBOX OPEN" dot bodyClassName="contact-body">
            <div className="contact-info">
              <PixelIcon name="mail" size={5} className="contact-mail" />
              <p className="contact-text">{contact.text}</p>
              <ul className="contact-links">
                {links.map((l) => (
                  <li key={l.label}>
                    <a href={l.url} target={l.url.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
                      <i className={l.icon} aria-hidden="true" />
                      <span className="cl-label">{l.label}</span>
                      <span className="cl-value">{l.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form className="contact-form" action={`https://formsubmit.co/${contact.formRecipient}`} method="POST">
              <input type="hidden" name="_subject" value={contact.formSubject} />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value="#" />

              <div className="form-row">
                <label className="field">
                  <span>--name</span>
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label className="field">
                  <span>--email</span>
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label className="field">
                <span>--subject</span>
                <input type="text" name="subject" placeholder="What's it about?" required />
              </label>
              <label className="field">
                <span>--message</span>
                <textarea name="message" rows="5" placeholder="Say hi…" required />
              </label>

              <button type="submit" className="btn btn-primary btn-block">
                Send message <span aria-hidden="true">↵</span>
              </button>
            </form>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
