import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Sleigh from './components/Sleigh'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Sleigh />
  </StrictMode>,
)
