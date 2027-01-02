import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  SkipToContent,
} from '@carbon/react'
import { Link, useLocation } from 'react-router-dom'
import { Email } from '@carbon/icons-react'

const pages = {
  '/': 'Home',
  '/#experience': 'Experience',
  '/#projects': 'Projects',
  '/resume': 'Resume',
  '/music': 'Music',
}

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const active = pathname === '/' ? '/' + hash : pathname
  return (
    <Header aria-label="Matthew Eleazar">
      <SkipToContent href="#main" />
      <HeaderName
        as={Link}
        to="/"
        prefix=""
        aria-label="ME — Matthew Eleazar home"
      >
        ME
      </HeaderName>
      <HeaderNavigation aria-label="Portfolio">
        {Object.entries(pages).map(([path, label]) => (
          <HeaderMenuItem
            key={path}
            as={Link}
            to={path}
            aria-current={active === path || active === path.replace('#', '') ? 'page' : undefined}
          >
            {label}
          </HeaderMenuItem>
        ))}
      </HeaderNavigation>
      <a
        className="contact"
        href="mailto:matteleazar@gmail.com"
        aria-label="Contact Matthew by email"
      >
        Contact <Email size={20} />
      </a>
    </Header>
  )
}
