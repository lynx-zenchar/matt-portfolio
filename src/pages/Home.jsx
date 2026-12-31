import { Avatar, Link, LinkButton, Label } from '@primer/react'
import {
  LocationIcon,
  MarkGithubIcon,
  LinkExternalIcon,
  BriefcaseIcon,
  MailIcon,
} from '@primer/octicons-react'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <div className="profile">
      <aside>
        <Avatar src="/mesoph.jpg" alt="Matthew Eleazar" size={280} />
        <h1>Matthew Eleazar</h1>
        <p className="meta">
          <LocationIcon /> Dallas, TX
        </p>
        <Label variant="success">Open to opportunities</Label>
        <LinkButton href="/experience" leadingVisual={BriefcaseIcon}>
          Experience
        </LinkButton>
        <Link
          href="https://github.com/lynx-zenchar"
          target="_blank"
          rel="noreferrer"
        >
          <MarkGithubIcon /> GitHub
        </Link>
        <Link
          href="https://www.linkedin.com/in/matthew-eleazar-nd/"
          target="_blank"
          rel="noreferrer"
        >
          <LinkExternalIcon /> LinkedIn
        </Link>
        <Link href="mailto:matteleazar@gmail.com">
          <MailIcon /> matteleazar@gmail.com
        </Link>
      </aside>
      <div>
        <section className="summary">
          <h2>Data Science · Machine Learning · Full Stack</h2>
          <p>
            I build machine learning models and web apps. I’m pursuing an M.S.
            in Data Science and AI at the University of Dallas after earning my
            B.S. in Computer Science at Notre Dame.
          </p>
        </section>
        <Skills />
        <section>
          <h2>Beyond the Code</h2>
          <p>
            I’m a former EMT, guitarist, and audio engineer based in Dallas, TX.
            I’m open to relocating anywhere in the US.
          </p>
          <Link href="tel:+14697207646">(469) 720-7646</Link>
        </section>
      </div>
    </div>
  )
}
