import { NavLink } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Button } from './ui/button'
import '../styles/Navbar.css'

export default function Navbar() {
  return (
    <header>
      <nav className="wrap">
        <NavLink to="/" className="brand" aria-label="Matthew Eleazar home">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M24 2 44 36H4Z M24 46 44 12H4Z" />
            <path d="M6 24Q24 5 42 24Q24 43 6 24Z" fill="#0b1a2e" />
            <circle cx="24" cy="24" r="6" />
            <circle cx="24" cy="24" r="2" fill="white" />
          </svg>
          <span>ME</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/experience">Experience</NavLink>
          <NavLink to="/projects">Projects</NavLink>
        </div>
        <Button asChild variant="outline" className="contact">
          <a href="mailto:matteleazar@gmail.com" aria-label="Contact Matthew">
            <span>Contact</span>
            <ArrowUpRight />
          </a>
        </Button>
      </nav>
    </header>
  )
}
