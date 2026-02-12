import Header from '../components/Header'
import Collapse from '../components/Collapse'
import Banner from '../components/Banner'
import collapses from '../data/collapses.json'
import imgBanner2 from '../assets/Banner_2.jpg'

function makeCollapses(collapses){
    
    let collapsesComponents = [];

    for (let i = 0; i< collapses.length ; i++)
    {
        collapsesComponents.push(<Collapse key={collapses[i].title} title={collapses[i].title} description={collapses[i].description} />)
    }

    return collapsesComponents;
}

function Apropos(){
    const allCollapses = makeCollapses(collapses)

    return(<div>
        <h1>À propos</h1>
        <Banner src={imgBanner2}/>
        <div className='all-collapse-container'>
            {allCollapses}
        </div>
    </div>)
}
export default Apropos