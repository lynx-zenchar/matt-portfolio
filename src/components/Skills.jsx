import { Label } from '@primer/react'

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

export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <Label key={item} variant="accent">
          {item}
        </Label>
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills">
      <h2>Technical Skills</h2>
      <div className="skills">
        {Object.entries(SKILL_CATEGORIES).map(([label, items]) => (
          <div key={label}>
            <h3>{label}</h3>
            <Tags items={items} />
          </div>
        ))}
      </div>
    </section>
  )
}
