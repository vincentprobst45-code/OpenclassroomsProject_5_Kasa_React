import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Accueil from './pages/Accueil/'
import Apropos from './pages/Apropos/'
import Error from './components/Error'
import Header from './components/Header'
import Footer from './components/Footer'

function AllRoutes(){
  return (<div>
    <Router>
    <Header />
      <Routes>
        <Route path="*" element={<Error />} />
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<Apropos />} />
      </Routes>
    <Footer />
    </Router>
  </div>

    )
}
export default AllRoutes