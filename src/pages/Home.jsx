import ProjectImage from '../components/ProjectImage'
import { useState } from 'react'
import { Button, ClickableTile } from '@carbon/react'
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  LogoGithub,
  LogoLinkedin,
  Email,
  Launch,
} from '@carbon/icons-react'
import { Link } from 'react-router-dom'
import { WorkHistory } from '../components/Experience'
import { PROJECTS } from '../data/projects'

function ExperienceSummary() {
  const [expanded, setExpanded] = useState(false)
  return (
    <section className="home-section" id="experience">
      <h2>Experience</h2>
      <div className="narrative">
        <p>
          At SFMG, I replaced four
          dense Excel reports with a centralized dashboard that helps 18
          investment professionals quickly identify idle cash, higher money market fund yield
          opportunitie using a custom agent, and model allocation drift over 67,000 managed accounts.
        </p>
        <p>
          I also built an on-premises infrastructure to run large language
          models privately and search/summarize tool (using RAG) for more than 70 MedTech
          investment memos.
        </p>
        <p>
          I’m now building software that flags billing discrepancies and
          unusual changes in portfolio performance from one quarter to the next for the firm.
        </p>
        <p>
          At UD, I automate course reporting for the eLearning team. At ND I
          was a TA for Algorithms, worked in a medical computer vision lab, played guitar, drums, and sang for various musical groups.
        </p>
        <Button
          kind="tertiary"
          renderIcon={expanded ? ChevronUp : ChevronDown}
          aria-expanded={expanded}
          aria-controls="work-history"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Hide work history' : 'View more experience'}
        </Button>
        <Link to="/experience">Experience, education and skills →</Link>
      </div>
      <div id="work-history" hidden={!expanded}>
        {expanded && <WorkHistory />}
      </div>
    </section>
  )
}

function FeaturedProjects() {
  return (
    <section id="projects" className="home-section">
      <h2>Featured Projects</h2>
      <div className="featured-grid">
        {PROJECTS.filter((project) => project.featured).map((project) => (
          <ClickableTile
            key={project.title}
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="feature-tile"
          >
            <ProjectImage project={project} />
            <h3>{project.title}</h3>
            <p>{project.featured.summary}</p>
            <span>
              GitHub <Launch aria-hidden="true" />
            </span>
          </ClickableTile>
        ))}
      </div>
      <Button as={Link} to="/projects" renderIcon={ArrowRight}>
        View more projects
      </Button>
    </section>
  )
}

const inferenceCode = `from vllm import LLM, SamplingParams

model = "Qwen/Qwen3.8-Flash-Next"

engine = LLM(
    model=model,
    dtype="auto",
    tensor_parallel_size=1,
    gpu_memory_utilization=0.9,
    max_model_len=8192,
    enable_prefix_caching=True,
)

sampling = SamplingParams(
    temperature=0.7,
    top_p=0.9,
    max_tokens=512,
)

def generate(prompt):
    outputs = engine.generate(
        [prompt],
        sampling_params=sampling,
    )
    return outputs[0].outputs[0].text`

// Tokenize only the Python constructs used in the decorative snippet.
const pythonTokens = /("[^"]*"|\b(?:from|import|def|return|True|LLM|SamplingParams|generate|\d+(?:\.\d+)?)\b)/g
const highlightedCode = inferenceCode.split(pythonTokens).map((token, index) => {
  if (index % 2 === 0) return token
  let kind = 'keyword'
  if (token.startsWith('"')) kind = 'string'
  else if (/^\d/.test(token) || token === 'True') kind = 'literal'
  else if (['LLM', 'SamplingParams', 'generate'].includes(token)) kind = 'callable'
  return <span key={index} className={kind}>{token}</span>
})

function InferenceBackdrop() {
  return (
    <pre className="inference-backdrop" aria-hidden="true">
      <code>{highlightedCode}</code>
    </pre>
  )
}

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <InferenceBackdrop />
        <img src="/grad-me-hero.jpg" width="512" height="512" alt="Matthew Eleazar" />
        <p className="greeting">Hi, I’m</p>
        <h1>Matthew Eleazar</h1>
        <p className="bio">
          I solve complex business problems by creating custom software applications and by building the infrastructure to run LLMs and agents.</p>
        <p className="bio">
          I earned my B.S. in Computer Science and a minor in Philosophy at the University of Notre Dame. I am now pursuing my M.S. in Data Science and AI at the University of
          Dallas. While in school, I'm also working as an AI/Software Engineer intern at SFMG Wealth Advisors in Plano, TX.
        </p>
        <p className="bio">

          Outside of work and school, I am a musician.
        </p>

        <p className="meta">Open to opportunities across the US.</p>
        <div className="social">
          <Button
            href="mailto:matteleazar@gmail.com"
            kind="ghost"
            hasIconOnly
            iconDescription="Email"
            renderIcon={Email}
          />
          <Button
            href="https://www.linkedin.com/in/matthew-eleazar-nd/"
            kind="ghost"
            hasIconOnly
            iconDescription="LinkedIn"
            renderIcon={LogoLinkedin}
            target="_blank"
            rel="noreferrer"
          />
          <Button
            href="https://github.com/lynx-zenchar"
            kind="ghost"
            hasIconOnly
            iconDescription="GitHub"
            renderIcon={LogoGithub}
            target="_blank"
            rel="noreferrer"
          />
        </div>
      </section>
      <ExperienceSummary />
      <FeaturedProjects />
    </div>
  )
}
