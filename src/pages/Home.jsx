import {
  ActionIcon,
  Anchor,
  Avatar,
  Button,
  Container,
  Divider,
  Flex,
  Group,
  Stack,
  Text,
  Title,
  Tooltip,
} from '@mantine/core'
import {
  IconArrowRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconMapPin,
} from '@tabler/icons-react'
import { Link } from 'react-router-dom'
import Skills from '../components/Skills'

const contacts = [
  ['GitHub', 'https://github.com/lynx-zenchar', <IconBrandGithub size={20} />],
  [
    'LinkedIn',
    'https://www.linkedin.com/in/matthew-eleazar-nd/',
    <IconBrandLinkedin size={20} />,
  ],
  ['Email', 'mailto:matteleazar@gmail.com', <IconMail size={20} />],
]

export default function Home() {
  return (
    <Container pb={60}>
      <Flex
        component="section"
        direction={{ base: 'column-reverse', sm: 'row' }}
        justify="space-between"
        align="center"
        gap="xl"
        py={{ base: 36, md: 80 }}
      >
        <Stack maw={640} gap="md">
          <Group gap={6} c="blue.3">
            <IconMapPin size={17} />
            <Text size="sm" fw={500}>
              Dallas, TX · Open to opportunities
            </Text>
          </Group>
          <Title
            fz="clamp(2rem, 6vw, 4rem)"
            lh={1.1}
            style={{ letterSpacing: '-0.045em' }}
          >
            Matthew Eleazar
          </Title>
          <Text fw={500} fz={{ base: 'md', sm: 'xl' }} c="blue.2">
            Data Science · Machine Learning · Full Stack
          </Text>
          <Text c="dark.1" size="lg" lh={1.7}>
            I build machine learning models and web apps. I’m pursuing an M.S.
            in Data Science and AI at the University of Dallas after earning my
            B.S. in Computer Science at Notre Dame.
          </Text>
          <Group gap={6} mt="xs">
            <Button
              component={Link}
              to="/experience"
              px={9}
              rightSection={<IconArrowRight size={17} />}
            >
              Experience
            </Button>
            {contacts.map(([name, url, icon]) => (
              <Tooltip key={name} label={name}>
                <ActionIcon
                  component="a"
                  variant="default"
                  size={36}
                  aria-label={name}
                  href={url}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {icon}
                </ActionIcon>
              </Tooltip>
            ))}
          </Group>
        </Stack>
        <Avatar
          src="/mesoph.jpg"
          alt="Matthew Eleazar"
          radius="50%"
          size="clamp(160px, 24vw, 290px)"
        />
      </Flex>
      <Divider mb={36} />
      <Skills />
      <Divider my={36} />
      <Title order={2} mb="md">
        Beyond the Code
      </Title>
      <Text c="dark.1" mb="sm">
        I’m a former EMT, guitarist, and audio engineer based in Dallas, TX. I’m
        open to relocating anywhere in the US.
      </Text>
      <Anchor href="tel:+14697207646">(469) 720-7646</Anchor>
    </Container>
  )
}
