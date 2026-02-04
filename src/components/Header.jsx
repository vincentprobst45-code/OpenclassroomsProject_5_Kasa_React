import { Link } from 'react-router-dom'
import logo from '../assets/LOGO.png'

function Header(){
    return (<header>
        <img src={logo} className='logo' />
        <nav className='nav-container'>
            <Link to="/">Accueil</Link>
            <Link to="/apropos">A Propos</Link>
        </nav>
    </header>)
}
export default Header