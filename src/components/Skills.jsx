import { Box, Flex, Group, Stack, Text, Title } from '@mantine/core'
import {
  IconCode,
  IconChartBar,
  IconBrain,
  IconStack,
} from '@tabler/icons-react'

const SKILL_CATEGORIES = {
  Programming: ['Python', 'SQL', 'R', 'JavaScript', 'Bash', 'Java', 'C/C++'],
  'Data Science': [
    'Google BigQuery',
    'Tableau',
    'Pandas',
    'Seaborn',
    'scikit-learn',
    'Logistic Regression',
    'K-Nearest Neighbors',
    'Random Forest',
    'XGBoost',
  ],
  'AI / ML': [
    'TensorFlow',
    'PyTorch',
    'Hugging Face',
    'BERTopic',
    'FAISS',
    'UMAP',
    'HDBSCAN',
  ],
  'Software Development': [
    'Git',
    'Linux',
    'React.js',
    'Node.js',
    'Django',
    'Flask',
    'RESTful APIs',
    'SQLite',
    'MySQL',
  ],
}

const icons = [IconCode, IconChartBar, IconBrain, IconStack]

export function Tags({ items }) {
  return (
    <Text size="sm" c="dark.1" lh={1.8}>
      {items.join(' · ')}
    </Text>
  )
}

export default function Skills() {
  return (
    <Stack component="section" id="skills" gap="lg">
      <Title order={2}>Technical Skills</Title>
      {Object.entries(SKILL_CATEGORIES).map(([label, items], i) => {
        const Icon = icons[i]
        return (
          <Flex
            key={label}
            gap={{ base: 6, sm: 'xl' }}
            direction={{ base: 'column', sm: 'row' }}
          >
            <Group gap="sm" w={260} style={{ flexShrink: 0 }}>
              <Icon size={22} color="var(--mantine-color-blue-4)" />
              <Text fw={600}>{label}</Text>
            </Group>
            <Box>
              <Tags items={items} />
            </Box>
          </Flex>
        )
      })}
    </Stack>
  )
}
