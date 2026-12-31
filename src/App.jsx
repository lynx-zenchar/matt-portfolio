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
import Home from './pages/Home'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import { useEffect } from 'react'

function ScrollToSection() {
  const { pathname, hash } = useLocation()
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
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToSection />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/resume"
            element={<Navigate replace to="/experience" />}
          />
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
