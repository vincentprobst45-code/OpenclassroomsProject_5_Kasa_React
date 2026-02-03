import { Link } from 'react-router-dom'

function Header(){
    return (<div>
        <p>link</p>
        <nav>
            <Link to="/">Accueil</Link>
            <Link to="/apropos">Questionnaire</Link>
        </nav>
    </div>)
}
export default Header