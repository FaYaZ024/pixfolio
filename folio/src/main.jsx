import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Folio from './folio'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Folio />
  </StrictMode>,
)
