import { Tile, Tag } from '@carbon/react'
import {
  Code,
  ChartColumn,
  MachineLearning,
  ApplicationWeb,
} from '@carbon/icons-react'

const SKILL_CATEGORIES = {
  Programming: ['Python', 'SQL', 'R', 'JavaScript', 'Bash', 'Java', 'C/C++', 'C#', 'MATLAB'],
  'Data Science': [
    'Google BigQuery',
    'Power BI', 'Excel', 'Streamlit',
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
    'LLMs', 'RAG', 'AI Agents', 'vLLM', 'LlamaIndex', 'Qdrant', 'OpenCV',
    'TensorFlow',
    'PyTorch',
    'Hugging Face',
    'BERTopic',
    'FAISS',
    'UMAP',
    'HDBSCAN',
  ],
  'Software Development': [
    'FastAPI', '.NET', 'Docker', 'AWS EC2',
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

const icons = [Code, ChartColumn, MachineLearning, ApplicationWeb]

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((value) => (
        <Tag key={value} type="gray" size="sm">
          {value}
        </Tag>
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div className="tiles skills">
        {Object.entries(SKILL_CATEGORIES).map(([label, items], index) => {
          const Icon = icons[index]
          return (
            <Tile key={label}>
              <Icon size={32} />
              <h3>{label}</h3>
              <p>{items.join(' · ')}</p>
            </Tile>
          )
        })}
      </div>
    </section>
  )
}
