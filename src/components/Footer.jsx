import { Anchor, Container, Divider, Group, Text } from '@mantine/core'

export default function Footer() {
  return (
    <Container component="footer" pb="xl">
      <Divider mb="xl" />
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          © {new Date().getFullYear()} Matthew Eleazar
        </Text>
        <Group>
          <Anchor href="mailto:matteleazar@gmail.com">Email</Anchor>
          <Anchor
            href="https://www.linkedin.com/in/matthew-eleazar-nd/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </Anchor>
          <Anchor
            href="https://github.com/lynx-zenchar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </Anchor>
        </Group>
      </Group>
    </Container>
  )
}
