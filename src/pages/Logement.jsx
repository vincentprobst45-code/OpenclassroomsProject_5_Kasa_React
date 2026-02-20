import LogementDetails from "../components/LogementDetails"
import { useParams } from "react-router-dom"
import Carousel from "../components/Carousel"
import annonces from '../data/annonces.json'
import Collapse from "../components/Collapse"
import Tag from "../components/Tag"
import Rating from "../components/Rating"
import { Navigate } from "react-router-dom";
import '../css/logement.scss'

function makeTags(tagNames){
    let tags = []
    tagNames.forEach((tagName) => tags.push(<Tag key={tagName} tagName={tagName} />))
    return tags
}


function Logement(){

    const {id} = useParams()
    let currentAnnonce
    annonces.forEach(annonce =>{
        if(annonce.id === id)
        {
            currentAnnonce = annonce
        }
    })
    
    if(!currentAnnonce)
    {
        return <Navigate to="/error" replace />
    }

    const tags = makeTags(currentAnnonce.tags)
    let equipmentList = []
    currentAnnonce.equipments.forEach((equipment,i) =>{equipmentList.push(<span key={i}>{equipment}<br /></span>)})

    
    return(<div className="page-logement">
        <Carousel pictures={currentAnnonce.pictures}/>
        <div className="annonce-container">
            <div className="annonce-title-description-tags-container">
                <p className="annonce-title">{currentAnnonce.title}</p>
                <p className="annonce-location">{currentAnnonce.location}</p>
                <div className="tags-container">{tags}</div>
            </div>
            <div className="annonce-host-tags-container">
                <div className="annonce-host-container">
                    <p className="annonce-host-name">{currentAnnonce.host.name}</p>
                    <img className="annonce-host-picture" src={currentAnnonce.host.picture} />
                </div>
                <Rating rating={currentAnnonce.rating} />
            </div>
        </div>
        <div className="annonce-flex-container-2">
        </div>
        <div className="logement-collapses-container">
            <Collapse title ="Description" description={currentAnnonce.description}/>
            <Collapse title ="Équipements" description={equipmentList}/>
        </div>
    </div>)
}
export default Logement