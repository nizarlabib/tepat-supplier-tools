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

// Product pages are written at build time (scripts/prerender.mjs); those are brought to life, not redrawn.
if (root.hasChildNodes() && window.__SEED_PRODUCT__) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
