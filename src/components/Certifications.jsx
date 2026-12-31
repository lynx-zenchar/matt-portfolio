import {
  Avatar,
  Button,
  Card,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core'
import { IconExternalLink } from '@tabler/icons-react'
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
    <Stack component="section" id="certifications">
      <Title order={2}>Certifications</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {CERTS.map((c) => (
          <Card component="article" key={c.pdf} withBorder padding="lg">
            <Group gap="xs">
              <Avatar src={c.icon} size="sm" alt="" />
              <Text size="sm" c="dimmed">
                {c.issuer} · {c.date}
              </Text>
            </Group>
            <Title order={3} size="lg" my="sm">
              {c.title}
            </Title>
            <Text mb="sm">{c.description}</Text>
            <Tags items={c.skills} />
            <Group mt="auto" pt="md">
              <Button
                component="a"
                href={c.pdf}
                variant="filled"
                color="blue.7"
                target="_blank"
                rel="noreferrer"
                rightSection={<IconExternalLink size={17} />}
              >
                View Certificate
              </Button>
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </Stack>
  )
}
