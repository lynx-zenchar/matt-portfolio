import {
  AppBar,
  Toolbar,
  Container,
  Button,
  Tabs,
  Tab,
  BottomNavigation,
  BottomNavigationAction,
  Typography,
  Paper,
} from '@mui/material'
import Home from '@mui/icons-material/HomeRounded'
import Work from '@mui/icons-material/WorkRounded'
import Code from '@mui/icons-material/CodeRounded'
import Mail from '@mui/icons-material/MailOutlineRounded'
import { Link, useLocation } from 'react-router-dom'

const pages = [
  { path: '/', label: 'Home', icon: <Home /> },
  { path: '/experience', label: 'Experience', icon: <Work /> },
  { path: '/projects', label: 'Projects', icon: <Code /> },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const active = pages.find((page) => page.path === pathname)?.path ?? false
  return (
    <>
      <AppBar position="sticky" elevation={1}>
        <Container>
          <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
            <Typography
              component={Link}
              to="/"
              variant="h6"
              sx={{ color: 'inherit', textDecoration: 'none' }}
            >
              Matthew Eleazar
            </Typography>
            <Tabs
              component="nav"
              value={active}
              sx={{ display: { xs: 'none', md: 'block' } }}
            >
              {pages.map(({ path, label, icon }) => (
                <Tab
                  key={path}
                  component={Link}
                  to={path}
                  value={path}
                  icon={icon}
                  iconPosition="start"
                  label={label}
                  sx={{ minHeight: 64 }}
                />
              ))}
            </Tabs>
            <Button
              href="mailto:matteleazar@gmail.com"
              variant="outlined"
              startIcon={<Mail />}
            >
              Contact
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
      <Paper
        square
        elevation={6}
        sx={{
          display: { md: 'none' },
          position: 'fixed',
          bottom: 0,
          insetInline: 0,
          zIndex: 'appBar',
          pb: 'env(safe-area-inset-bottom)',
        }}
      >
        <BottomNavigation
          component="nav"
          showLabels
          value={active}
          sx={{ height: 68, bgcolor: 'transparent' }}
        >
          {pages.map(({ path, label, icon }) => (
            <BottomNavigationAction
              key={path}
              component={Link}
              to={path}
              value={path}
              label={label}
              icon={icon}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </>
  )
}
