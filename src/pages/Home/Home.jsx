import './Home.css'
import About from '../About/About'
import Process from '../Process/Process'
import Portfolio from '../Portfolio/Portfolio'
import Skills from '../Skills/Skills'
import { Link } from 'react-router-dom'
import Services from '../Services/Services'
import Contact from '../Contact/Contact'
import portfolioImg from '../../assets/img/portfolio-img.png'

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
          <img className='home__img' src={portfolioImg}/>
          </div>
        </div>
        <About/>
        <Process/>
        <Portfolio/>
        <div className="project__idea">
          <div className="container">
            <div className="idea__inner">
              <h1>Do you have Project Idea? <br /> Let's discuss your project</h1>
              <p>Let's turn your ideas into real project and bring <br /> a lot of benefit to many people</p>
              <Link to={'/services'}><button>Let's work together <i className="bi bi-arrow-right"></i></button></Link>
            </div>
          </div>
        </div>
        <Skills/>
        <Services/>
        <Contact/>
    </div>
  )
}
export default Home