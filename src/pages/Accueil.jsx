import Header from '../components/Header'
import Banner from '../components/Banner'
import Card from '../components/Card'
import annonces from '../data/annonces.json'
import ImgBanner1 from '../assets/Image_Banner_1.jpg'

function makeCards(){

    let cardComponents = [];

    for (let i = 0; i< annonces.length ; i++)
    {
        cardComponents.push(<Card key={annonces[i].id} id={annonces[i].id} titre={annonces[i].title} imgSrc={annonces[i].cover} />)
    }

    return cardComponents;
}

function Accueil(){
    
    const allCards = makeCards()
    const displayedCards = allCards.slice(0,6)


    return (<div>
        <h1>Accueil</h1>
        <Banner src={ImgBanner1} text="Chez vous, partout et ailleurs"/>
        <div className='cards-container'>{displayedCards}</div>
    </div>)
}
export default Accueil

