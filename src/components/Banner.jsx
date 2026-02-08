import ImgBanner1 from '../assets/Image_Banner_1.jpg'




function Banner(){
    return(<div className='banner-container'>
        <img className="banner-img" src={ImgBanner1}></img>
        <div className='layer'></div>
        <h2 className='banner-text'>Chez vous, partout et ailleurs</h2>
    </div>)
}
export default Banner