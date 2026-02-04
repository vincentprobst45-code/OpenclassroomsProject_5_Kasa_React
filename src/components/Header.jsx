import { Link } from 'react-router-dom'
import logo from '../assets/LOGO.png'
import  '../styles.scss'

function Header(){
    return (<div className="header-container">
        <img src={logo} className='logo' />
        <nav className='nav-container'>
            <Link to="/">Accueil</Link>
            <Link to="/apropos">A Propos</Link>
        </nav>
    </div>)
}
export default Header