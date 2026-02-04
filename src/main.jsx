import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import AllRoutes from './AllRoutes.jsx'
import './styles.scss'
import Header from './components/Header.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AllRoutes />
  </StrictMode>,
)
