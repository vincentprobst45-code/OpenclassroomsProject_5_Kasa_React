import '../css/carousel.scss'


function makeImages(pictures){
    let list = []
    pictures.forEach((picture) => {
        list.push(<li key={picture}><img src={picture} /></li>)
    });
    return list
}
function scrollCarousel(e){
  console.log(e.classList)
  if(e.classList.contains("left"))
  {
    e.parentElement.scrollLeft-=e.parentElement.offsetWidth;
  } else {
    e.parentElement.scrollLeft+=e.parentElement.offsetWidth;
  }
}
function getScroll(e)
{
  // console.log(e.scrollLeft)
}

function Carousel(props){
  
  const {pictures} = props
  const list = makeImages(pictures)
return(<div className="carousel-container">
<ul onScroll={(e) => getScroll(e.target)}>
  <i className="fa-solid fa-angle-down left" onClick={(e) => scrollCarousel(e.target)}></i>
  <i className="fa-solid fa-angle-down right" onClick={(e) => scrollCarousel(e.target)}></i>
  {list}
</ul>

</div>)
}
export default Carousel