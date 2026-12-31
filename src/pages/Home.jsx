import { Button, Link } from '@carbon/react'
import {
  ArrowRight,
  LogoGithub,
  LogoLinkedin,
  Location,
  Email,
} from '@carbon/icons-react'
import { Link as RouterLink } from 'react-router-dom'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <p className="meta">
            <Location size={16} />
            Dallas, TX · Open to opportunities
          </p>
          <h1>Matthew Eleazar</h1>
          <p className="focus">Data Science · Machine Learning · Full Stack</p>
          <p className="bio">
            I build machine learning models and web apps. I’m pursuing an M.S.
            in Data Science and AI at the University of Dallas after earning my
            B.S. in Computer Science at Notre Dame.
          </p>
          <div className="actions">
            <Button as={RouterLink} to="/experience" renderIcon={ArrowRight}>
              Experience
            </Button>
            <Button
              href="https://github.com/lynx-zenchar"
              kind="ghost"
              hasIconOnly
              iconDescription="GitHub"
              renderIcon={LogoGithub}
              target="_blank"
              rel="noreferrer"
            />
            <Button
              href="https://www.linkedin.com/in/matthew-eleazar-nd/"
              kind="ghost"
              hasIconOnly
              iconDescription="LinkedIn"
              renderIcon={LogoLinkedin}
              target="_blank"
              rel="noreferrer"
            />
            <Button
              href="mailto:matteleazar@gmail.com"
              kind="ghost"
              hasIconOnly
              iconDescription="Email"
              renderIcon={Email}
            />
          </div>
        </div>
        <img src="/mesoph.jpg" alt="Matthew Eleazar" />
      </section>
      <Skills />
      <section>
        <h2>Beyond the Code</h2>
        <p className="bio">
          I’m a former EMT, guitarist, and audio engineer based in Dallas, TX.
          I’m open to relocating anywhere in the US.
        </p>
        <Link href="tel:+14697207646">(469) 720-7646</Link>
      </section>
    </>
  )
}
