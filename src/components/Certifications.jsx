import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Typography,
} from '@mui/material'
import OpenInNew from '@mui/icons-material/OpenInNew'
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
    <Box component="section" id="certifications">
      <Typography variant="h2" sx={{ mb: 3 }}>
        Certifications
      </Typography>
      <Box
        sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, gap: 2 }}
      >
        {CERTS.map((c) => (
          <Card
            key={c.pdf}
            component="article"
            sx={{ display: 'flex', flexDirection: 'column' }}
          >
            <CardHeader
              avatar={<Avatar src={c.icon} />}
              title={c.issuer}
              subheader={c.date}
            />
            <CardContent sx={{ pt: 0, flex: 1 }}>
              <Typography variant="h3">{c.title}</Typography>
              <Typography color="text.secondary" sx={{ my: 2 }}>
                {c.description}
              </Typography>
              <Tags items={c.skills} />
            </CardContent>
            <CardActions>
              <Button
                href={c.pdf}
                target="_blank"
                rel="noreferrer"
                endIcon={<OpenInNew />}
              >
                View Certificate
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  )
}
