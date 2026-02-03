import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Accueil from './pages/Accueil/'
import Apropos from './pages/Apropos/'

ReactDOM.render(
  <React.StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/survey" element={<Apropos />} />
      </Routes>
    </Router>
  </React.StrictMode>,
  document.getElementById('root')
)

