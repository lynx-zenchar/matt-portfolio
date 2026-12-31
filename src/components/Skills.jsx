import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import Code from '@mui/icons-material/CodeRounded'
import Analytics from '@mui/icons-material/AnalyticsRounded'
import Psychology from '@mui/icons-material/PsychologyRounded'
import Layers from '@mui/icons-material/LayersRounded'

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

const icons = [Code, Analytics, Psychology, Layers]

export function Tags({ items }) {
  return (
    <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }}>
      {items.map((item) => (
        <Chip
          key={item}
          label={item}
          size="small"
          sx={{
            height: 'auto',
            '& .MuiChip-label': { whiteSpace: 'normal', py: 0.5 },
          }}
        />
      ))}
    </Stack>
  )
}

export default function Skills() {
  return (
    <Box component="section" id="skills">
      <Typography variant="h2" sx={{ mb: 3 }}>
        Technical Skills
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { sm: 'repeat(2,1fr)', lg: 'repeat(4,1fr)' },
          gap: 2,
        }}
      >
        {Object.entries(SKILL_CATEGORIES).map(([category, skills], i) => {
          const Icon = icons[i]
          return (
            <Card key={category}>
              <CardContent>
                <Icon color="primary" fontSize="large" />
                <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
                  {category}
                </Typography>
                <Tags items={skills} />
              </CardContent>
            </Card>
          )
        })}
      </Box>
    </Box>
  )
}
