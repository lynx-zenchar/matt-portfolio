import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import Work from '@mui/icons-material/WorkRounded'
import Certifications from '../components/Certifications'
import Skills, { Tags } from '../components/Skills'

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
    logo: '/notredame.png',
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
  { org: 'SFMG' },
  {
    title: 'Graduate Student Technical Analytics Assistant',
    org: 'University of Dallas, eLearning Dept.',
    logo: '/university_of_dallas.png',
    location: 'Irving, TX',
    date: 'Sep 2025 – Present',
    bullets: [
      'Analyze 10,000+ Brightspace data points using SQL and Excel to produce executive-ready reports with 16 data visualizations for College of Business leadership.',
      'Engineer ETL workflows transforming Banner SIS/Brightspace datasets into modular SQLite databases; execute validation queries surfacing enrollment discrepancies.',
      'Develop 23+ course control sheets from registrar CSV datasets to support eLearning operations workflow.',
    ],
  },
  {
    title: 'Teaching Assistant — Design & Analysis of Algorithms',
    org: 'University of Notre Dame',
    logo: '/notredame.png',
    location: 'Notre Dame, IN',
    date: 'Jan 2025 – May 2025',
    bullets: [
      'Led twice-weekly office hours guiding 40+ CS students through algorithms, proofs, and complexity analysis.',
      'Graded 250+ algorithm and proof sections across six assignments with detailed pedagogical feedback.',
    ],
  },
  {
    title: 'Research Assistant',
    org: 'Medical CV Lab (Prof. Danny Chen) & PPG Lab (Prof. Adam Czajka)',
    logo: '/notredame.png',
    location: 'University of Notre Dame',
    date: 'Oct 2022 – May 2025',
    bullets: [
      'Evaluated Meta SAM2 and ZipLab MPVSS for polyp detection and semantic segmentation on SUN-SEG (158,690 labeled colonoscopy frames).',
      'Built GPU-enabled Conda environments, resolving 20+ dependency conflicts and building preprocessing pipelines for easy/hard dataset splits.',
      'Engineered a tensor indexing pipeline extracting spatial patches across 256-frame facial video sequences as inputs to a 3D-CNN remote PPG model.',
      'Deployed end-to-end OpenCV inference pipeline achieving ~15 FPS pulse waveform extraction via consumer webcam.',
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
    <Card component="article">
      <CardHeader
        avatar={
          <Avatar
            src={logo}
            sx={{
              bgcolor: logo ? 'white' : 'primary.main',
              color: 'primary.contrastText',
              '& img': { objectFit: 'contain' },
            }}
          >
            <Work />
          </Avatar>
        }
        title={<Typography variant="h3">{org || school}</Typography>}
        subheader={[date, location].filter(Boolean).join(' · ')}
      />
      {(title || degree) && (
        <CardContent sx={{ pt: 0 }}>
          <Typography variant="subtitle1" color="primary">
            {title || degree}
          </Typography>
          {bullets && (
            <Box
              component="ul"
              sx={{
                pl: 2.5,
                mb: 0,
                color: 'text.secondary',
                '& li': { mt: 1 },
              }}
            >
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </Box>
          )}
          {courses && (
            <>
              <Typography sx={{ my: 1.5 }}>
                GPA {gpa} · Relevant coursework
              </Typography>
              <Tags items={courses} />
            </>
          )}
        </CardContent>
      )}
    </Card>
  )
}

export default function Experience() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h1">Experience</Typography>
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
        {['Education', 'Certifications', 'Skills'].map((label) => (
          <Button
            variant="outlined"
            key={label}
            href={'#' + label.toLowerCase()}
          >
            {label}
          </Button>
        ))}
      </Stack>
      <Stack spacing={6} sx={{ mt: 5 }}>
        <Box component="section">
          <Typography variant="h2" sx={{ mb: 3 }}>
            Work Experience
          </Typography>
          <Stack spacing={2}>
            {EXPERIENCE.map((entry) => (
              <Entry key={entry.org} entry={entry} />
            ))}
          </Stack>
        </Box>
        <Box component="section" id="education">
          <Typography variant="h2" sx={{ mb: 3 }}>
            Education
          </Typography>
          <Stack spacing={2}>
            {EDUCATION.map((entry) => (
              <Entry key={entry.school} entry={entry} />
            ))}
          </Stack>
        </Box>
        <Certifications />
        <Skills />
      </Stack>
    </Container>
  )
}
