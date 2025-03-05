import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import Poems from './pages/Poems.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Poems />
  </StrictMode>,
)
