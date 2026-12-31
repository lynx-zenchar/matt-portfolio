import { Container, Stack, Link, Typography, Divider } from '@mui/material'

export default function Footer() {
  return (
    <footer>
      <Divider />
      <Container
        sx={{
          pt: 4,
          pb: { xs: 'calc(100px + env(safe-area-inset-bottom))', md: 4 },
        }}
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{ gap: 2, justifyContent: 'space-between' }}
        >
          <Typography color="text.secondary" variant="body2">
            © {new Date().getFullYear()} Matthew Eleazar
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link href="mailto:matteleazar@gmail.com">Email</Link>
            <Link
              href="https://www.linkedin.com/in/matthew-eleazar-nd/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </Link>
            <Link
              href="https://github.com/lynx-zenchar"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Link>
          </Stack>
        </Stack>
      </Container>
    </footer>
  )
}
