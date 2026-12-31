import {
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Link,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import ArrowForward from '@mui/icons-material/ArrowForwardRounded'
import GitHub from '@mui/icons-material/GitHub'
import LinkedIn from '@mui/icons-material/LinkedIn'
import LocationOn from '@mui/icons-material/LocationOnRounded'
import { Link as RouterLink } from 'react-router-dom'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <Container sx={{ pt: 3, pb: 8 }}>
      <Paper
        elevation={0}
        sx={{
          background:
            'radial-gradient(circle at 78% 45%,#153e71, #0b1a2e 48%,#14181d)',
          borderRadius: 2,
          display: 'grid',
          gridTemplateColumns: { md: '1.15fr 1fr' },
          alignItems: 'center',
          gap: 3,
          p: { xs: 2, sm: 5, lg: 7 },
          mb: 6,
        }}
      >
        <Box>
          <Chip
            size="small"
            icon={<LocationOn />}
            color="primary"
            variant="outlined"
            label="Dallas, TX · Open to opportunities"
          />
          <Typography
            variant="h1"
            sx={{ fontSize: 'clamp(3rem,7vw,6.5rem)', lineHeight: 1.03, my: 3 }}
          >
            Matthew
            <br />
            <Box component="span" sx={{ color: 'primary.main' }}>
              Eleazar
            </Box>
          </Typography>
          <Typography variant="h6" component="p">
            Data Science · Machine Learning · Full Stack
          </Typography>
          <Typography color="text.secondary" sx={{ my: 2, lineHeight: 1.7 }}>
            I build machine learning models and web apps. I’m pursuing an M.S.
            in Data Science and AI at the University of Dallas after earning my
            B.S. in Computer Science at Notre Dame.
          </Typography>
          <Stack
            direction="row"
            sx={{ gap: { xs: 0, sm: 1 }, flexWrap: 'wrap', mt: 3 }}
          >
            <Button
              sx={{ px: { xs: 1.5, sm: 2.5 } }}
              component={RouterLink}
              to="/experience"
              variant="contained"
              endIcon={<ArrowForward />}
            >
              View Experience
            </Button>
            <Tooltip title="GitHub">
              <IconButton
                href="https://github.com/lynx-zenchar"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <GitHub />
              </IconButton>
            </Tooltip>
            <Tooltip title="LinkedIn">
              <IconButton
                href="https://www.linkedin.com/in/matthew-eleazar-nd/"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <LinkedIn />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>
        <Box
          component="img"
          src="/mesoph.jpg"
          alt="Matthew Eleazar"
          sx={{
            gridRow: { xs: 1, md: 'auto' },
            width: '75%',
            maxWidth: { xs: 160, md: 300 },
            aspectRatio: '1',
            objectFit: 'cover',
            borderRadius: '50%',
            mx: 'auto',
          }}
        />
      </Paper>
      <Skills />
      <Typography variant="h2" sx={{ mt: 6, mb: 2 }}>
        Beyond the Code
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        I’m a former EMT, guitarist, and audio engineer based in Dallas, TX. I’m
        open to relocating anywhere in the US.
      </Typography>
      <Link href="tel:+14697207646">(469) 720-7646</Link>
    </Container>
  )
}
