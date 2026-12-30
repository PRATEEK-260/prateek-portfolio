import { MaskRow } from './MaskRow.jsx'
import { ScrollParagraph } from './ScrollParagraph.jsx'
import { useInView } from '../hooks.js'
import { about, skills, experience, history, clients, motto, socials, site } from '../content.js'

function Skills() {
  return (
    <div className="block-list">
      <p className="label">What I do</p>
      {skills.map((s) => (
        <MaskRow
          key={s.title}
          front={
            <div className="row">
              <h2 className="h1">{s.title}</h2>
              <p className="desc ghost">{s.desc}</p>
            </div>
          }
          back={
            <div className="row">
              <h2 className="h1">{s.title}</h2>
              <p className="desc">{s.desc}</p>
            </div>
          }
        />
      ))}
    </div>
  )
}

// `alt` renders the red copy: other words, same layout, no ids.
export function About({ alt }) {
  return (
    <section id={alt ? undefined : 'about'} className="section">
      <ScrollParagraph label={about.label} lines={alt ? about.altLines : about.lines} still={alt} />
      <Skills />
    </section>
  )
}

export function Work({ alt }) {
  return (
    <section id={alt ? undefined : 'work'} className="section">
      <ScrollParagraph label={experience.label} lines={alt ? experience.altLines : experience.lines} still={alt} />
      <div className="block-list">
        <p className="label">History</p>
        {history.map((h) => (
          <MaskRow
            key={h.role}
            className="history"
            front={
              <div className="row row--history">
                <span className="h3 year">{h.year}</span>
                <div>
                  <p className="h3">{h.role}</p>
                  <p className="desc">{h.company}</p>
                  <p className="desc touch-only">{h.alt}</p>
                </div>
              </div>
            }
            back={
              <div className="row row--history">
                <span className="h3 year">{h.year}</span>
                <div>
                  <p className="h3">{h.alt}</p>
                  <p className="desc">{h.company}</p>
                </div>
              </div>
            }
          />
        ))}
      </div>

      <div className="spacer" />
      <ScrollParagraph label={clients.label} lines={alt ? clients.altLines : clients.lines} still={alt} />
      <div className="block-list">
        {clients.items.map((c) => (
          <MaskRow
            key={c.name}
            href={c.href}
            front={
              <div className="row">
                <h2 className="h1">{c.name}</h2>
                <p className="desc ghost">{c.desc} <span className="more">View code ↗</span></p>
              </div>
            }
            back={
              <div className="row">
                <h2 className="h1">{c.name}</h2>
                <p className="desc">{c.desc} <span className="more">View code ↗</span></p>
              </div>
            }
          />
        ))}
        <div className="dots" aria-hidden="true"><span /><span /><span /></div>
      </div>
    </section>
  )
}

function Motto({ alt }) {
  const text = alt ? motto.altText : motto.text
  const [ref, inView] = useInView({ threshold: 0.5 })
  let i = 0
  return (
    <div className={`motto${alt || inView ? ' is-in' : ''}`} ref={ref} data-cursor="extend">
      <p className="label">{motto.label}</p>
      <p className="motto_text h1" aria-label={text}>
        {text.split(' ').map((word, wi) => (
          <span className="word" key={wi} aria-hidden="true">
            {[...word].map((c, ci) => (
              <span className="char" key={ci} style={{ '--i': i++ }}>{c}</span>
            ))}
          </span>
        ))}
      </p>
      <p className="desc motto_credit">— {alt ? motto.altCredit : motto.credit}</p>
    </div>
  )
}

export function Contact({ alt }) {
  return (
    <section id={alt ? undefined : 'contact'} className="section section--contact">
      <Motto alt={alt} />
      <div className="contact">
        <div className="contact_col">
          <p className="label">Connect</p>
          <ul className="socials">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" data-cursor="contract">
                  <span className="roll">
                    <span>{s.name}</span>
                    <span aria-hidden="true">{s.name}</span>
                  </span>
                  <span className="desc">{s.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="contact_col">
          <p className="label">Email</p>
          <a className="contact_big" href={`mailto:${site.email}`} data-cursor="contract">{site.email}</a>
          <p className="desc ghost">{site.emailNote}</p>
          <p className="label label--gap">Phone</p>
          <a className="contact_big" href={`tel:${site.phone.replace(/\s/g, '')}`} data-cursor="contract">{site.phone}</a>
          <p className="desc ghost">{site.phoneNote}</p>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer_name" aria-label={site.name}>{site.name}</p>
      <div className="footer_meta">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Built with React</span>
      </div>
    </footer>
  )
}
