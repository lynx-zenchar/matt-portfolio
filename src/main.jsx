import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@primer/primitives/dist/css/primitives.css'
import '@primer/primitives/dist/css/functional/themes/dark.css'
import { BaseStyles, ThemeProvider } from '@primer/react'
import './portfolio.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider colorMode="night" nightScheme="dark">
      <BaseStyles className="portfolio">
        <App />
      </BaseStyles>
    </ThemeProvider>
  </StrictMode>,
)
