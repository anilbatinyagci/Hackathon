import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { servisCalisaniKaydet } from './lib/uygulamaYukle.js'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import './styles.css'
import './hareket.css'
import './tema.css'

servisCalisaniKaydet()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
