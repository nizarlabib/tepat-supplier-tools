import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages written at build time (scripts/prerender.mjs) are brought to life, not redrawn. The small script in
// index.html empties the root when the address is not the one the page was written for.
if (root.hasChildNodes()) {
  window.__HYDRATING__ = true
  hydrateRoot(root, app)
} else {
  // Seeds only belong to the markup they were written with.
  window.__SEED_PRODUCT__ = undefined
  window.__SEED_CATALOG__ = undefined
  createRoot(root).render(app)
}
