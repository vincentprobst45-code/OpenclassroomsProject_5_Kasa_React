import React from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Accueil from './pages/Accueil/'
import Apropos from './pages/Apropos/'
// const Logement = React.lazy(() => import('./pages/Logement/'))
import Logement from './pages/Logement'
import LogementDetails from './components/LogementDetails'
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
        <Route path="/logement/:id/" element={<Logement />} />
        {/* <Route path="/logement/" element={<React.Suspense fallback={<div>Loading...</div>}><Logement /></React.Suspense>} /> */}
        {/* <Route path="/logement/:id/" element={<React.Suspense fallback={<div>Loading...</div>}><Logement /></React.Suspense>} /> */}
      </Routes>
    <Footer />
    </Router>
  </div>

    )
}
export default AllRoutes