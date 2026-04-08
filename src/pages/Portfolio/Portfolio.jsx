import './Portfolio.css'
import web1 from '../../assets/img/web1.jpg'
import web2 from '../../assets/img/web2.jpg'
import web3 from '../../assets/img/web3.jpg'
import web4 from '../../assets/img/web4.jpg'
import web5 from '../../assets/img/web5.jpg'
import web6 from '../../assets/img/web6.jpg'
import { Link } from 'react-router-dom'

function Portfolio() {
  return (
    <div className='Portfolio'>
      <div className="container">
        <div className="portfolio__header">
        <h1>Portfolio</h1>
        <p>Since now, I have made over 6 websites during my education period</p>
        </div>
        <ul className="portolio__list">
          <li className="portfolio__item">
            <img width={400} height={228} src={web1} alt="" />
            <div>
            <span>UI-UX DESIGN</span>
            <h4>Books</h4>
            <p>Visitors can search for writers and books <br /> and add them to the shelf.</p>
            <Link to={'https://book-fixed-89m8zx7lk-muhammadamins-projects-7aed5be2.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
            </div>
          </li>
          <li className="portfolio__item">
            <img width={400} height={228} src={web2} alt="" />
           <div>
           <span>UI-UX DESIGN</span>
            <h4>Coffee</h4>
            <p>Visitors can learn about coffee</p>
            <Link to={'https://coffee-kappa-gilt-46.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
           </div>
          </li>
          <li className="portfolio__item">
            <img width={400} height={228} src={web3} alt="" />
            <div>
            <span>UI-UX DESIGN</span>
            <h4>Food Order</h4>
            <p>In this webiste customers can order <br /> food, drinks, desserts, etc...</p>
            <Link to={'https://food-five-livid.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
            </div>
          </li>
          <li className="portfolio__item">
            <img width={400} height={228} src={web4} alt="" />
           <div>
           <span>UI-UX DESIGN</span>
            <h4>Movie Villa</h4>
            <p>Visitors can search and watch movies in this web</p>
            <Link to={'https://movies-five-tau-42.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
           </div>
          </li>
          <li className="portfolio__item">
            <img width={400} height={228} src={web5} alt="" />
            <div>
            <span>UI-UX DESIGN</span>
            <h4>Namanganliklar</h4>
            <p>Visitors can get to know news from Namanganliklar</p>
            <Link to={'https://namanganliklar-six.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
            </div>
          </li>
          <li className="portfolio__item">
            <img width={400} height={228} src={web6} alt="" />
           <div>
           <span>UI-UX DESIGN</span>
            <h4>Myteam</h4>
            <p>This web offers customers team services</p>
            <Link to={'https://myteam-sigma-seven.vercel.app/'}><button>See <i className="bi bi-arrow-right"></i></button></Link>
           </div>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Portfolio