import ImgBanner1 from '../assets/Image_Banner_1.jpg'




function Banner(props){
    const {src,text} = props
    return(<div className='banner-container'>
        <img className="banner-img" src={src}></img>
        <div className='layer'></div>
        <h2 className='banner-text'>{text}</h2>
    </div>)
}
export default Banner