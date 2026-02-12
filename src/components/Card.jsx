import { Link } from "react-router-dom"

function Card(props){
    const {id,imgSrc, titre} = props
    return(<Link to={`/logement/${id}`} >
        <article data-id={id} className="card">
        <img src={imgSrc} alt="image de la location"/>
        <div className="card-text-container">
            <p className="card-text">{titre}</p>
        </div>
    </article>
    </Link>)
}            <Link to="/">Accueil</Link>

export default Card