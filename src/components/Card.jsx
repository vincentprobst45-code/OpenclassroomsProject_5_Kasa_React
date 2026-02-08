function Card(props){
    const {imgSrc, titre} = props
    return(<article className="card">
        <img src={imgSrc} alt="image de la location"/>
        <div className="card-text-container">
            <p className="card-text">{titre}</p>
        </div>
    </article>)
}
export default Card