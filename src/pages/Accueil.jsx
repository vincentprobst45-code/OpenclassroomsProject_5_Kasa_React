import Banner from '../components/Banner'
import Card from '../components/Card'
import annonces from '../data/annonces.json'
import ImgBanner1 from '../assets/Image_Banner_1.jpg'
import '../css/accueil.scss'
import { useState } from 'react'
function makeCards(){

    let cardComponents = [];

    for (let i = 0; i< annonces.length ; i++)
    {
        cardComponents.push(<Card key={annonces[i].id} id={annonces[i].id} titre={annonces[i].title} imgSrc={annonces[i].cover} />)
    }

    return cardComponents;
}

function Accueil(){
    
    const [annoncesIndex, updateAnnoncesIndex] = useState(0)
    const allCards = makeCards()
    const displayedCards = allCards.slice(0+annoncesIndex,6+annoncesIndex)
    const LastPage =  annonces.length%6 > 0 ? 1 : 0
    const numberOfPages = parseInt(Math.floor(annonces.length/6) + LastPage)
    return (<div className='page-accueil'>
        <h1>Accueil</h1>
        <Banner src={ImgBanner1} text="Chez vous, partout et ailleurs"/>
        <div className='cards-container'>{displayedCards}</div>
        <div className='annonces-pages-buttons-container'>
            <button onClick={() => updateAnnoncesIndex(Math.max(0,annoncesIndex-6))}><i className="fa-solid fa-angle-down left"></i><p>Précédent</p></button>
            <p className='annonces-pages-counter'>Page {annoncesIndex/6+1}/{numberOfPages}</p>
            <button onClick={() => updateAnnoncesIndex(annoncesIndex+6 > annonces.length ? annoncesIndex : annoncesIndex+6)}><p>Suivant</p> <i className="fa-solid fa-angle-down right"></i></button>
        </div>
    </div>)
}
export default Accueil

