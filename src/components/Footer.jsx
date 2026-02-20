
import logoWhite from '../assets/logo-white.png'
import '../css/footer.scss'

function Footer(){
    return(<footer>
        <img className='logo-white' src={logoWhite} />
        <p>© 2020 Kasa. All rights reserved</p>
    </footer>)
}
export default Footer