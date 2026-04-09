import './Process.css'

function Process() {
  return (
    <div className='Process'>
      <div className="container">
        <div className="process__wrapper">
          <div className="process__info">
            <h1>Work Process</h1>
            <p>I use 4 methods in my field. Such as research, analyze,design and launch</p>
            <p>I research customer's needs, analyze it, design responsive charming websites and apps and perform my projects to people</p>
          </div>
          <ul className="process__list">
            <li className="process__item">
              <span><i class="bi bi-journal-text"></i></span>
              <h4>1. Reaseach</h4>
              <p>I research people's needs according to what they really want </p>
            </li>
            <li className="process__item">
              <span><i class="bi bi-graph-up"></i></span>
              <h4>2. Analyze</h4>
              <p>I analyze how to build UI/UX web interfaces based on their request</p>
            </li>
            <li className="process__item">
              <span><i class="bi bi-pencil"></i></span>
              <h4>3. Design</h4>
              <p>I design websites using libraries. Such as, bootstrap, Tailwind CSS and  Ant design.</p>
            </li>
            <li className="process__item">
              <span><i class="bi bi-laptop"></i></span>
              <h4>4. Launch</h4>
              <p>I make sure my websites are running smoothly and perfectly before I launch them.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Process