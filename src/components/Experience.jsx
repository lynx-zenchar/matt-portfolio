import { Link, UnorderedList, ListItem } from '@carbon/react'
import { Portfolio } from '@carbon/icons-react'
import Certifications from './Certifications'
import Skills, { Tags } from './Skills'

const EDUCATION = [
  {
    school: 'University of Dallas',
    logo: '/university_of_dallas.png',
    location: 'Irving, TX',
    degree: 'M.S. Data Science and AI',
    date: 'Expected May 2027',
    gpa: '4.0',
    courses: [
      'SQL Programming & ML',
      'Programming with AI',
      'Data Visualization',
      'Quantitative Methods',
    ],
  },
  {
    school: 'University of Notre Dame',
    logo: '/notre-dame-monogram.png',
    location: 'Notre Dame, IN',
    degree: 'B.S. Computer Science; Minor in Philosophy',
    date: 'May 2025',
    gpa: '3.3',
    courses: [
      'Design & Analysis of Algorithms',
      'Data Structures',
      'Database Concepts',
      'Probability & Statistics',
      'Theory of Computing',
      'Modern Web Development',
      'Computer Architecture',
      'Logic Design',
    ],
  },
]

const EXPERIENCE = [
  {
    title: 'AI/Software Engineer Intern',
    org: 'SFMG Wealth Advisors',
    logo: '/sfmg.png',
    location: 'Plano, TX',
    date: 'Jun 2026 – Present',
    bullets: [
      'Replaced four Excel reports with a Python and Streamlit dashboard that 18 investment professionals use to review 67,000+ accounts across a $3.4 billion portfolio serving 1,132 households. Daily Orion API updates flag idle cash, opportunities for higher yields, upcoming bond maturities, and allocation drift.',
      'Developing a pipeline that pulls quarterly portfolio, private equity, and billing data from the Orion REST API. The companion React, Vite, and FastAPI app flags performance outliers, billing discrepancies, benchmark drift, and classification errors.',
      'Built a retrieval-augmented generation (RAG) system for 70+ MedTech investment memos using LlamaIndex, Qdrant, FastAPI, and vLLM. Combined hybrid search and reranking with GPU-accelerated OCR for PDFs.',
      'Deployed an on-premises LLM platform on two NVIDIA DGX Spark nodes connected via ConnectX-7. Ran quantized models with vLLM and Open WebUI in Docker to keep client data on-site and avoid an estimated $4,000 in annual API costs.',
      'Set up an agent that retrieves money market fund yields.',
      'Built a C# and .NET 8 WinForms application that automates annual HR and Finance budgeting through Excel COM interop.',
    ],
  },
  {
    title: 'Graduate Student Technical Analytics Assistant (Part-Time)',
    org: 'University of Dallas, eLearning Department',
    logo: '/university_of_dallas.png',
    location: 'Irving, TX',
    date: 'Sep 2025 – Present',
    bullets: [
      'Analyze 10,000+ Brightspace data points using SQL and Excel to produce reports and technical documentation with 16 visualizations of student engagement for College of Business leadership.',
      'Engineer ETL workflows transforming Banner SIS/Brightspace datasets into modular SQLite databases; execute validation queries surfacing enrollment discrepancies.',
      'Automate the conversion of Banner SIS CSV files into 23+ recurring course reports and operational control sheets using Python.',
    ],
  },
  {
    title: 'Teaching Assistant — Design & Analysis of Algorithms',
    org: 'University of Notre Dame, CSE Department',
    logo: '/notre-dame-monogram.png',
    location: 'Notre Dame, IN',
    date: 'Jan 2025 – May 2025',
    bullets: [
      'Led twice-weekly office hours guiding 40+ CS students through algorithms, proofs, and complexity analysis.',
      'Graded 250+ algorithm and proof sections across six assignments with detailed pedagogical feedback.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Notre Dame Medical Computer Vision Lab (Prof. Danny Chen) & PPG Lab (Prof. Adam Czajka)',
    logo: '/notre-dame-monogram.png',
    location: 'Notre Dame, IN',
    date: 'Oct 2022 – May 2025',
    bullets: [
      'Evaluated Meta SAM2 and ZipLab MPVSS for polyp detection and semantic segmentation on SUN-SEG (158,690 labeled colonoscopy frames).',
      'Built GPU-ready Python and Conda environments and resolved 20+ dependency conflicts, including CUDA issues. Wrote Bash scripts to standardize six endoscopy video datasets for training and evaluation.',
      'Engineered a tensor indexing pipeline extracting spatial patches across 256-frame facial video sequences as inputs to a 3D-CNN remote PPG model.',
      'Supported webcam inference at approximately 1 FPS in a Python and OpenCV pipeline that extracted pulse waveforms from facial video.',
    ],
  },
  {
    title: 'Technical Validation Analyst Intern',
    org: 'IDEA Center',
    logo: '/ideacenter.jpeg',
    location: 'South Bend, IN',
    date: 'Jun 2024 – Aug 2024',
    bullets: [
      'Evaluated a spectrally selective photonic structure for energy-efficient window applications, analyzing U-Value, SHGC, and Visible Light Transmittance.',
      'Processed 15,000+ spectral datapoints in Python, revealing ~20% better solar-heat rejection vs. commercial window films.',
      'Conducted competitive market analysis and presented findings to business development stakeholders.',
    ],
  },
  {
    title: 'UI/UX Designer Intern',
    org: 'We2Link',
    logo: '/we2link.png',
    location: 'Los Angeles, CA (Remote)',
    date: 'Jun 2022 – Sep 2022',
    bullets: [
      'Organized 38+ Figma wireframes into structured user flows for a medication-tracking app for TBI patients.',
      'Added 12 new mobile wireframes and initiated layouts for a companion web interface.',
    ],
  },
  {
    title: 'Emergency Medical Technician Intern',
    org: 'MedStar911 Mobile Healthcare',
    logo: '/medstar.png',
    location: 'Fort Worth, TX',
    date: 'July 2021',
    bullets: [
      'Assessed and monitored 10+ patients across trauma, psychiatric, and medical 911 calls; performed vitals, primary/secondary assessments, and ESO Suite documentation.',
      'Administered oxygen therapy, BVM ventilation, hemorrhage control, and naloxone; coordinated patient advocacy with EMS and ED staff.',
    ],
  },
]

const ACTIVITIES = [
  {
    org: 'Pangdemonium',
    title: 'Co-founder, Guitarist & Audio Engineer — Punk Rock Band',
    date: 'Aug 2021 – May 2025',
    location: 'Notre Dame, IN',
  },
  {
    org: 'Fighting Irish Marching Band',
    title: 'Drumline — University of Notre Dame',
    logo: '/notre-dame-monogram.png',
    date: 'Aug 2023 – May 2025',
    location: 'Notre Dame, IN',
  },
]

function Entry({ entry }) {
  const {
    org,
    school,
    logo,
    date,
    title,
    degree,
    location,
    gpa,
    courses,
    bullets,
  } = entry
  return (
    <article className="entry">
      {logo ? <img src={logo} alt="" /> : <Portfolio size={32} />}
      <div>
        <h3>{org || school}</h3>
        {date && (
          <p className="meta">
            {date} · {location}
          </p>
        )}
        {(title || degree) && <p className="role">{title || degree}</p>}
        {bullets && (
          <UnorderedList>
            {bullets.map((b) => (
              <ListItem key={b}>{b}</ListItem>
            ))}
          </UnorderedList>
        )}
        {courses && (
          <>
            <p>GPA {gpa} · Relevant coursework</p>
            <Tags items={courses} />
          </>
        )}
      </div>
    </article>
  )
}

export function WorkHistory() {
  return EXPERIENCE.map((entry) => <Entry key={entry.org} entry={entry} />)
}

export default function Experience() {
  return (
    <>
      <div id="experience">
        <h1>Experience</h1>
        <nav className="links" aria-label="Experience sections">
          {['Education', 'Certifications', 'Skills'].map((label) => (
            <Link key={label} href={'#' + label.toLowerCase()}>
              {label}
            </Link>
          ))}
        </nav>
        <WorkHistory />
      </div>
      <section id="education">
        <h2>Education</h2>
        {EDUCATION.map((entry) => (
          <Entry key={entry.school} entry={entry} />
        ))}
      </section>
      <Certifications />
      <Skills />
      <section>
        <h2>Leadership &amp; Extracurriculars</h2>
        {ACTIVITIES.map((entry) => (
          <Entry key={entry.org} entry={entry} />
        ))}
      </section>
      <section>
        <h2>Beyond the Code</h2>
        <p className="bio">
          I’m a former EMT, guitarist, and audio engineer based in Dallas, TX.
          I’m open to relocating anywhere in the US.
        </p>
        <Link href="tel:+14697207646">(469) 720-7646</Link>
      </section>
    </>
  )
}
