import { Anchor, Button, Container, Group, Paper, Text } from '@mantine/core'
import { IconMail } from '@tabler/icons-react'
import { Link, useLocation } from 'react-router-dom'

const pages = {
  '/': 'Home',
  '/experience': 'Experience',
  '/projects': 'Projects',
}

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <Paper
      component="header"
      radius={0}
      bg="dark.7"
      style={{ borderBottom: '1px solid var(--mantine-color-dark-5)' }}
    >
      <Container>
        <Group justify="space-between" h={76} gap={4} wrap="nowrap">
          <Anchor
            component={Link}
            to="/"
            underline="never"
            aria-label="Matthew Eleazar home"
          >
            <Text fw={800} size="xl" c="blue.3">
              ME
            </Text>
          </Anchor>
          <Group component="nav" gap={{ base: 0, sm: 'xs' }} wrap="nowrap">
            {Object.entries(pages).map(([path, label]) => (
              <Button
                key={path}
                component={Link}
                to={path}
                variant={pathname === path ? 'filled' : 'subtle'}
                aria-current={pathname === path ? 'page' : undefined}
                color={pathname === path ? 'blue.7' : 'gray.4'}
                px={{ base: 7, sm: 16 }}
              >
                {label}
              </Button>
            ))}
          </Group>
          <Button
            component="a"
            variant="default"
            href="mailto:matteleazar@gmail.com"
            leftSection={<IconMail size={17} />}
            visibleFrom="sm"
          >
            Contact
          </Button>
        </Group>
      </Container>
    </Paper>
  )
}
