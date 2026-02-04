import { Link } from 'react-router-dom'


function Error() {
    return (
        <div>
            <p className="error404">404</p>
            <h1 className="error404message">Oups! La page que vous demandez n'existe pas.</h1>
            <Link className='link-underline' to="/">Retourner sur la page d'accueil</Link>
        </div>
    )
}
 
export default Error