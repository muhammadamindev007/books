import './Header.css'
import { Link, useLocation } from 'react-router-dom'


function Header() {
  const location = useLocation().pathname

  return (
    <div className='Header'>
      <div className="container">
      <nav className='header__nav'>
        <Link to={'/'}> <div className="logo"> <span>M</span> <p>Muhammadamin</p></div></Link>
        <ul className="header__list">
          <li className="header__item">
            <Link className={location == '/'?'header__a active':'header__a'} to={'/'}>Home</Link>
          </li>
          <li className="header__item">
            <Link className={location == '/about'?'header__a active':'header__a'} to={'/about'}>About</Link>
          </li>
          <li className="header__item">
            <Link className={location == '/process'?'header__a active':'header__a'} to={'/process'}>Process</Link>
          </li>
          <li className="header__item">
            <Link className={location == '/portfolio'?'header__a active':'header__a'} to={'/portfolio'}>Portfolio</Link>
          </li>
          <li className="header__item">
            <Link className={location == '/skills'?'header__a active':'header__a'} to={'/skills'}>Skills</Link>
          </li>
          <li className="header__item">
             <Link className={location == '/services'?'header__a active':'header__a'} to={'/services'}>Services</Link>
          </li>
          <li className="header__item">
            <Link to={'/contact'}>Contact</Link>
          </li>
        </ul>
      </nav>
      </div>
    </div>
  )
}

export default Header