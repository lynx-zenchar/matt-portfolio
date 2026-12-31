import { UnderlineNav, LinkButton } from '@primer/react'
import {
  BookIcon,
  BriefcaseIcon,
  RepoIcon,
  MailIcon,
} from '@primer/octicons-react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <header className="masthead">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="bar">
        <Link to="/">Matthew Eleazar</Link>
        <LinkButton
          href="mailto:matteleazar@gmail.com"
          leadingVisual={MailIcon}
        >
          Contact
        </LinkButton>
      </div>
      <UnderlineNav aria-label="Portfolio" variant="flush">
        {[
          ['/', 'Home', BookIcon],
          ['/experience', 'Experience', BriefcaseIcon],
          ['/projects', 'Projects', RepoIcon],
        ].map(([path, label, icon]) => (
          <UnderlineNav.Item
            key={path}
            as={Link}
            to={path}
            icon={icon}
            aria-current={pathname === path ? 'page' : undefined}
          >
            {label}
          </UnderlineNav.Item>
        ))}
      </UnderlineNav>
    </header>
  )
}
