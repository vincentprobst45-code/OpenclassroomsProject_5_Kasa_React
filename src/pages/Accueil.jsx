import Header from '../components/Header'
import Banner from '../components/Banner'
import Card from '../components/Card'
import annonces from '../../annonces.json';

function makeCards(annonces){

    let cards = [];

    for (let i = 0; i< annonces.length ; i++)
    {
        cards.push(<Card titre={annonces[i].title} imgSrc={annonces[0].cover} />)
    }

    return cards;
}

function Accueil(){
    
    const allCards = makeCards(annonces)
    const displayedCards = allCards.slice(0,6)


    return (<div>
        <h1>Accueil</h1>
        <Banner />
        <div className='cards-container'>{displayedCards}</div>
    </div>)
}
export default Accueil