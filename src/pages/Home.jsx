import {
  ArrowRight,
  CodeXml,
  ChartNoAxesCombined,
  BrainCircuit,
  Layers,
  Mail,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Halo from '../components/Halo'
import { Button } from '../components/ui/button'
import { Card, CardTitle, CardHeader, CardContent } from '../components/ui/card'
import '../styles/Home.css'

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

const icons = [CodeXml, ChartNoAxesCombined, BrainCircuit, Layers]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="intro">
            <div className="availability">
              <i /> Open to opportunities <span>·</span> Dallas, TX
            </div>
            <h1>
              Matthew
              <br />
              <span>Eleazar</span>
            </h1>
            <p className="roles">
              Data Science <b>/</b> Machine Learning <b>/</b> Full Stack
            </p>
            <p className="bio">
              I build machine learning models and web apps. I’m pursuing an M.S.
              in Data Science and AI at the University of Dallas after earning
              my B.S. in Computer Science at Notre Dame.
            </p>
            <div className="actions">
              <Button size="lg" asChild>
                <Link to="/experience">
                  View Experience <ArrowRight />
                </Link>
              </Button>
              <Button size="icon-lg" variant="outline" asChild>
                <a
                  aria-label="GitHub"
                  href="https://github.com/lynx-zenchar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                </a>
              </Button>
              <Button size="icon-lg" variant="outline" asChild>
                <a
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/matthew-eleazar-nd/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                </a>
              </Button>
              <Button size="icon-lg" variant="outline" asChild>
                <a aria-label="Email" href="mailto:matteleazar@gmail.com">
                  <Mail />
                </a>
              </Button>
            </div>
          </div>
          <Halo />
        </div>
      </section>
      <section className="wrap skills-section">
        <h2>Technical Skills</h2>
        <div className="skill-grid">
          {Object.entries(SKILL_CATEGORIES).map(([category, skills], i) => {
            const Icon = icons[i]
            return (
              <Card key={category}>
                <CardHeader>
                  <CardTitle>
                    <Icon />
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>
        <div className="more-about">
          <h2>Beyond the Code</h2>
          <p className="bio">
            I’m a former EMT, guitarist, and audio engineer based in Dallas, TX.
            I’m open to relocating anywhere in the US.
          </p>
          <a href="tel:+14697207646">(469) 720-7646</a>
        </div>
      </section>
    </>
  )
}
