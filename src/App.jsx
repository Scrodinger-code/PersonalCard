import { profile } from './data.js'
import { Icon } from './icons.jsx'

const base = import.meta.env.BASE_URL

function Identity() {
  const { avatar, name, user, pronouns, bio, email } = profile
  return (
    <header className="identity">
      <div className="portrait">
        {avatar ? <img src={base + avatar} alt="" /> : name[0]}
        <span className="terminal"><Icon type="terminal" /></span>
      </div>
      <div>
        <h1>{name}</h1>
        <p className="username">{user} · {pronouns}</p>
      </div>
      <p className="bio">{bio}</p>
      <a className="email" href={`mailto:${email}`}>
        <Icon type="email" size={18} /> {email}
      </a>
    </header>
  )
}

function Readme() {
  return (
    <section className="readme">
      <div className="filename">
        <span>{profile.user}</span> / <strong>README<span>.md</span></strong>
      </div>
      <div className="banner">
        <div className="intro">
          <div className="copy">
            <p className="path"><b>❯</b> ~/{profile.user}</p>
            <h2>Backend <span>Engineer</span></h2>
            <p>{profile.specialty}</p>
          </div>
        </div>
        <ul className="stack" aria-label="Technology stack">
          {profile.stack.map(({ name, color, icon }) => (
            <li key={icon} style={{ '--accent': color }}>
              <svg aria-hidden="true"><use href={`${base}stack.svg#${icon}`} /></svg>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Contacts() {
  return (
    <nav aria-label="Contacts">
      <h2>Contacts</h2>
      <div className="contacts">
        {profile.socials.map(({ type, href, name, handle }) => (
          <a key={type} href={href} target="_blank" rel="noreferrer">
            <Icon type={type} size={22} />
            <span>{name}<small>{handle}</small></span>
            <Icon type="arrowRight" className="arrow" size={17} />
          </a>
        ))}
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <main>
      <Identity />
      <div className="content">
        <Readme />
        <Contacts />
      </div>
      {profile.footer && <footer>{profile.footer}</footer>}
    </main>
  )
}
