import { useState } from 'react'
import './Contact.css'
import { Link } from 'react-router-dom'

function Contact() {

  const token = "8670067077:AAEgL5OlwTWC6Ty98G0RrFarbgRa-nIiAzI"
  const chatId = "1574856304"

  const [formData, setFormData] = useState({ name: "", email: "", location: "", budget: "", message: "", })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const text = `
    Name: ${formData.name}
    Email: ${formData.email}
    Location: ${formData.location}
    Budget: ${formData.budget}
    `

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text
      })
    })

    alert("Yuborildi")
  }

  return (
    <div className='Contact'>
      <div className="container">
        <div className="discussion__inner">
          <div className="discussion__wrapper">
            <h2>Let’s discuss your Project</h2>
            <p className='discussion__text'>Bring me your ideas and I turn them into real projects</p>
            <ul className="discussion__list">
              <li className="discussion__item">
                <div className='discussion__div'><i class="bi bi-geo-alt"></i></div>
                <div className="discussion__info">
                  <span>Adress:</span>
                  <p>Karatash,Tashkent</p>
                </div>
              </li>
              <li className="discussion__item">
                <div className='discussion__div'><i class="bi bi-envelope"></i></div>
                <div className="discussion__info">
                  <span>My Email:</span>
                  <p>hamidullayev1607@gmail.com</p>
                </div>
              </li>
              <li className="discussion__item">
                <div className='discussion__div'><i class="bi bi-telephone"></i></div>
                <div className="discussion__info">
                  <span>Call Me Now:</span>
                  <p>+998-90-757-01-10</p>
                </div>
              </li>
            </ul>
            <ul className="logos__list1">
              <li className="logos__item">
                <Link to={'https://www.instagram.com/muhammadamin29340/'}><button><i class="bi bi-instagram"></i></button></Link>
              </li>
              <li className="logos__item">
                <Link to={'https://www.linkedin.com/in/muhammadamin-hamidullayev-673020398/'}><button><i class="bi bi-linkedin"></i></button></Link>
              </li>
              <li className="logos__item">
                <Link to={'https://web.telegram.org/a/'}><button><i class="bi bi-telegram"></i></button></Link>
              </li>
            </ul>
          </div>
          <div className="submitting">
            <p>Bring me your ideas and I turn them into real projects</p>
            <form className='form-control d-flex flex-column'>
              <input value={formData.name} onChange={handleChange} type="text" placeholder='Name*' name='name' />
              <input value={formData.email} onChange={handleChange} type="email" placeholder='Email*' name='email' />
              <input value={formData.location} onChange={handleChange} type="text" placeholder='Location*' name='location' />
              <input value={formData.budget} onChange={handleChange} type="text" placeholder='Budget*' name='budget' />
              <input value={formData.message} onChange={handleChange} type="text" placeholder='Message*' name='message' />
              <button onClick={handleSubmit} type='button'>Submit <i class="bi bi-send"></i></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact