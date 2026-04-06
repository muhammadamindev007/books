import './Home.css'
import homeImg from '../../assets/img/home-img.png'
import About from '../About/About'
import Process from '../Process/Process'
import Portfolio from '../Portfolio/Portfolio'

function Home(){

  return (
    <div className='Home'>
        <div className="container">
          <div className="home__wrapper">
          <div className="home__header">
            <div className="home__info">
              <h1>Hello, I am <br /> Hamidullayev Muhammadamin </h1>
              <p>I'm a Freelance UI/UX Designer and Developer based in Tashkent, Uzbekistan. I strive to build immersive and beautiful web applications through carefully crafted code and user-centric design.</p>
            </div>
            <ul className="home__list">
              <li className="home__item">
                <h3>0 Y.</h3>
                <p>Experience</p>
              </li>
              <li className="home__item">
                <h3>6 +</h3>
                <p>Projects Completed</p>
              </li>
              <li className="home__item">
                <h3>1</h3>
                <p>Happy Client</p>
              </li>
            </ul>
          </div>
          <img className='home__img' src={homeImg} alt="" />
          </div>
        </div>
        <About/>
        <Process/>
        <Portfolio/>
    </div>
  )
}
export default Home