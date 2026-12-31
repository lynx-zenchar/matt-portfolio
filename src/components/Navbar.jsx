import { ActionGroup, Button, Item, Text } from '@adobe/react-spectrum'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Email from '@spectrum-icons/workflow/Email'

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <header className="masthead">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="bar">
        <Link to="/" className="brand">
          Matthew Eleazar
        </Link>
        <nav aria-label="Portfolio">
          <ActionGroup
            aria-label="Pages"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[pathname]}
            onAction={(key) => navigate(key)}
            isQuiet
          >
            <Item key="/">Home</Item>
            <Item key="/experience">Experience</Item>
            <Item key="/projects">Projects</Item>
          </ActionGroup>
        </nav>
        <Button
          elementType="a"
          variant="secondary"
          href="mailto:matteleazar@gmail.com"
        >
          <Email />
          <Text>Contact</Text>
        </Button>
      </div>
    </header>
  )
}
