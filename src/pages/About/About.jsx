import './About.css'
import { useEffect, useState } from 'react'
import aboutImg from '../../assets/img/portfolio-img.png'
import cv from '../../CV/cv.pdf'
import { Link } from 'react-router-dom'

function About() {
  const texts = ['I am a Front-end Developer','I am a FY Student of MDIST','I am a Strart-Upper','I am a Wrestler']
  const [index,setIndex] = useState(0)

  useEffect(()=>{
    const interval = setInterval(()=>{
      setIndex((prev)=>(prev+1)%texts.length)
    },3000)
  },[])

  return (
    <div className='About'>
        <div className="container">
          <div className="about__wrapper">
            <div className="about__img">
              <img width={324} height={368} src={aboutImg} alt="" />
              <ul className="logos__list">
                  <li className="logos__item">
                    <Link to={'https://www.instagram.com/muhammadamin29340/'}><button><i className="bi bi-instagram"></i></button></Link>
                  </li>
                  <li className="logos__item">
                    <Link to={'https://www.linkedin.com/in/muhammadamin-hamidullayev-673020398/'}><button><i className="bi bi-linkedin"></i></button></Link>
                  </li>
                  <li className="logos__item">
                    <Link to={'https://web.telegram.org/a/'}><button><i className="bi bi-telegram"></i></button></Link>
                  </li>
                </ul>
            </div>
            <div className="about__info">
              <h3>{texts[index]}</h3>
              <p>I design and develop services for customers specializing creating stylish, modern websites, web services and online stores. My passion is to design digital user experiences.</p>
              <p>I design and develop services for customers specializing creating stylish, modern websites, web services.</p>
              <div className="about__control">
                <Link to={'/portfolio'}><button className='about__btn1'>My Project</button></Link>
                <a href={cv} download={cv}><button className='about__btn2'><i className="bi bi-download"></i> Download CV</button></a>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default About