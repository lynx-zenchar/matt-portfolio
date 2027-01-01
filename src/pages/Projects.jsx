import ProjectImage from '../components/ProjectImage'
import { Link, Button, Tile, UnorderedList, ListItem } from '@carbon/react'
import { LogoGithub, Launch } from '@carbon/icons-react'
import { Tags } from '../components/Skills'

import { PROJECTS } from '../data/projects'

const categories = {
  'ai-ml': 'AI/ML',
  'data-science': 'Data Science',
  'full-stack': 'Full Stack',
  mobile: 'Mobile',
}

function ProjectCard({ project: p }) {
  return (
    <Tile>
      <ProjectImage project={p} className="preview" />
      <p className="meta">
        {p.type} · {p.date}
      </p>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <UnorderedList>
        {p.highlights.map((h) => (
          <ListItem key={h}>{h}</ListItem>
        ))}
      </UnorderedList>
      <Tags items={p.tags} />
      {(p.github || p.demo) && (
        <div className="actions">
          {p.github && (
            <Button
              kind="tertiary"
              renderIcon={LogoGithub}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${p.title} on GitHub`}
            >
              GitHub
            </Button>
          )}
          {p.demo && (
            <Button
              renderIcon={Launch}
              href={p.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
            </Button>
          )}
        </div>
      )}
    </Tile>
  )
}

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <nav className="links" aria-label="Project categories">
        {Object.entries(categories).map(([id, label]) => (
          <Link key={id} href={'#' + id}>
            {label}
          </Link>
        ))}
      </nav>
      {Object.entries(categories).map(([id, label]) => (
        <section key={id} id={id}>
          <h2>{label}</h2>
          <div className="tiles">
            {PROJECTS.filter((p) => p.category === label).map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
