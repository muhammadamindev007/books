import './Services.css'

function Services() {
  return (
    <div className='Services'>
      <div className="container">
      <div className="services__wrapper">
      <div className="sevices__info">
      <h1>What I do?</h1>
      <p>I use JavaScript and Frameworks to improve UX and I use libraries such as, bootstrap,Tailwind CSS and ANT design to improve UI</p>
      <p>I develop my websites by connecting data through API</p>
      </div>
      <ul className="services__list">
        <li className="services__item">
          <p className='item__title'>User Experience (UX)</p>
          <p className='item__text'>UX is about creating smooth, simple, and enjoyable experiences for every user.</p>
        </li>
        <li className="services__item">
          <p className='item__title'>User Interface (UI)</p>
          <p className='item__text'>Great UI creates visual harmony that users enjoy exploring.</p>
        </li>
        <li className="services__item">
          <p className='item__title'>Web Development</p>
          <p className='item__text'>Web development transforms ideas into powerful digital experiences.</p>
        </li>
      </ul>
      </div>
      </div>
    </div>
  )
}

export default Services