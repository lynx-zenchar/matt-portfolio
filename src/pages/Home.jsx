import {
  Button,
  ButtonGroup,
  Link,
  StatusLight,
  Text,
} from '@adobe/react-spectrum'
import ArrowRight from '@spectrum-icons/workflow/ArrowRight'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <StatusLight variant="positive">
            Open to opportunities · Dallas, TX
          </StatusLight>
          <h1>Matthew Eleazar</h1>
          <p className="focus">Data Science · Machine Learning · Full Stack</p>
          <p className="bio">
            I build machine learning models and web apps. I’m pursuing an M.S.
            in Data Science and AI at the University of Dallas after earning my
            B.S. in Computer Science at Notre Dame.
          </p>
          <ButtonGroup>
            <Button elementType="a" variant="accent" href="/experience">
              <Text>Experience</Text>
              <ArrowRight />
            </Button>
            <Button
              elementType="a"
              variant="secondary"
              href="https://github.com/lynx-zenchar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Button>
            <Button
              elementType="a"
              variant="secondary"
              href="https://www.linkedin.com/in/matthew-eleazar-nd/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </Button>
          </ButtonGroup>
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
