import { Button, Tile } from '@carbon/react'
import { Launch } from '@carbon/icons-react'
import { Tags } from './Skills'

const CERTS = [
  {
    icon: '/datacamp-icon.webp',
    title: 'PostgreSQL: Summary Statistics & Window Functions',
    issuer: 'DataCamp',
    date: 'MAR 11, 2026',
    description:
      'Computed summary statistics and applied window functions for advanced analytical queries in PostgreSQL.',
    skills: ['PostgreSQL', 'Window Functions', 'Data Analysis', 'Aggregation'],
    pdf: '/pdfs/postrgesql_summarystats_windowfunc_certificate.pdf',
  },
  {
    icon: '/datacamp-icon.webp',
    title: 'Cleaning Data in PostgreSQL',
    issuer: 'DataCamp',
    date: 'MAR 05, 2026',
    description:
      'Performed data cleaning techniques including handling nulls, formatting inconsistencies, and data validation in SQL.',
    skills: ['PostgreSQL', 'Data Cleaning', 'Data Wrangling'],
    pdf: '/pdfs/clean_data_postgresql_certificate.pdf',
  },
  {
    icon: '/datacamp-icon.webp',
    title: 'Joining Data in SQL',
    issuer: 'DataCamp',
    date: 'FEB 19, 2026',
    description:
      'Mastered SQL joins including INNER, LEFT, RIGHT, and advanced multi-table joins for relational datasets.',
    skills: ['SQL', 'Joins', 'Relational Databases'],
    pdf: '/pdfs/joining_data_sql_certificate.pdf',
  },
  {
    icon: '/datacamp-icon.webp',
    title: 'Intermediate SQL Certificate',
    issuer: 'Datacamp',
    date: 'FEB 05, 2026',
    description: 'Advanced SQL querying and data manipulation.',
    skills: ['SQL', 'Joins', 'Aggregation'],
    pdf: '/pdfs/intermediate_sql_certificate.pdf',
  },
]

export default function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      <div className="tiles">
        {CERTS.map((c) => (
          <Tile key={c.pdf}>
            <p className="meta">
              <img width="24" height="24" src={c.icon} alt="" />
              {c.issuer} · {c.date}
            </p>
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <Tags items={c.skills} />
            <div className="actions">
              <Button
                href={c.pdf}
                kind="tertiary"
                target="_blank"
                rel="noreferrer"
                renderIcon={Launch}
              >
                View Certificate
              </Button>
            </div>
          </Tile>
        ))}
      </div>
    </section>
  )
}
