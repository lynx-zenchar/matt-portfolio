// App.jsx
import {
  BrowserRouter,
  Navigate,
  useLocation,
  Routes,
  Route,
} from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Experience from './components/Experience'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Resume from './pages/Resume'
import Music from './pages/Music'
import { useEffect } from 'react'

function HomeRoute() {
  const { hash } = useLocation()
  if (['#education', '#skills', '#certifications'].includes(hash)) {
    return <Navigate replace to={'/experience' + hash} />
  }
  return <Home />
}

function ScrollToSection() {
  const { key, hash } = useLocation()
  useEffect(() => {
    const section = document.getElementById(hash.slice(1))
    if (!section) {
      window.scrollTo(0, 0)
      return
    }
    // Wait for the final text metrics before positioning the anchor.
    let active = true
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready
      if (active) section.scrollIntoView()
    })
    return () => {
      active = false
      cancelAnimationFrame(frame)
    }
  }, [key, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToSection />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/music" element={<Music />} />
          <Route
            path="/certifications"
            element={<Navigate replace to="/experience#certifications" />}
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
