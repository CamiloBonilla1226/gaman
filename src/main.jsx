import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Gaman from './gaman'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Gaman />
  </StrictMode>,
)
