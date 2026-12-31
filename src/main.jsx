import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider, defaultTheme } from '@adobe/react-spectrum'
import './portfolio.css'
import App from './App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider
      theme={defaultTheme}
      colorScheme="dark"
      minHeight="100vh"
      UNSAFE_className="portfolio"
    >
      <App />
    </Provider>
  </StrictMode>,
)
