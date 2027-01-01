import { Button, Link } from '@carbon/react'
import { Download, Launch } from '@carbon/icons-react'

const resumeUrl = '/Matthew_Eleazar_Resume.pdf'

export default function Resume() {
  return (
    <div className="resume">
      <div className="resume-heading">
        <h1>Resume</h1>
        <div className="links">
          <Link href={resumeUrl} target="_blank" rel="noreferrer" renderIcon={Launch}>
            Open PDF in new tab
          </Link>
          <Button href={resumeUrl} download renderIcon={Download}>
            Download resume
          </Button>
        </div>
      </div>
      <iframe title="Matthew Eleazar’s resume" src={resumeUrl + '#view=FitH'} />
    </div>
  )
}
