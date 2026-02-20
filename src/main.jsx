import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// import './index.css'
//import App from './App.jsx'
import AllRoutes from './AllRoutes.jsx'
import './styles.scss'
import Header from './components/Header.jsx'
import Footer from './components/Footer'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Router>
        <Header />
        <AllRoutes />
        <Footer />
    </Router>
  </StrictMode>,
)
