import '../css/rating.scss'

function Rating(props){

    let {rating} = props

    let stars = []
    for (let i = 0; i < 5 ; i++ )
    {
        if(rating >=1)
        {
            stars.push(<i key={i+"star"}className="fa-solid fa-star"> </i>)
        }
        else
        {
            stars.push(<i key={i+"star"} className="fa-regular fa-star"></i>)
        }
        rating -=1;
    }
    return (<div className='rating-container'>
        {stars}
    </div>)
}
export default Rating