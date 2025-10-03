import React from 'react'
import './Contact.css'; // Assuming you have a CSS file for Contact component styles
import { Link } from 'react-router-dom';

function Contact() {
  return (
    <div className="contact">
           <h1>Get In Touch </h1>

           <p className='contactTextFirst'>Want to get in touch with us? Here is how you can contact us. We are here to answer all your queries.</p>

           <div className="contactBanner">

            <h2>Registered Office</h2>

            <p className='contactP'>City Gate Office</p>
            <p className='contactP'>246 - 250 Romford Road</p>
            <p className='contactP'>Forest Gate </p>
            <p className='contactP'>London, E7 9HZ</p>

            <p className="contactText"><strong>Call us:</strong>020 8534 9028</p>

            <p className="contactText"><strong>Email us:</strong><a href='#'>info@stnsecurity</a></p>

            <p className="contactText"><strong>Sales:</strong>0333 0500230</p>

            <p className="contactText"><strong>Sales:</strong><a href='#'>sales@stnsecurity.co.uk</a></p>

            <p className='contactTextOne'>If you wish us to contact you, please fill in the contact form below and we will be in touch.</p>

            </div> 

            <div className="contactForm">

            <div className="recruitmentName">
                      <div className="contactNameLabel">
                               <label htmlFor="name">First Name</label>
                               <br />
                      <input type="text" id="name" placeholder='Enter your name' />
                      </div>

                      <div className="contactNameLabel">
                         <label htmlFor="name">Last Name</label>
                         <br />
                      <input type="text" id="name" placeholder='Enter your name' />
                      </div>

                  </div>

                  <div className="recruitmentEmail">
                      <div className="recruitmentNameLabel">
                        <label htmlFor="email">Email</label>
                        <br />
                      <input type="email" id="email" placeholder='Enter your email' />
                      </div>

                      <div className="recruitmentNameLabel">
                        <label htmlFor="phone">Phone</label>
                        <br />
                      <input type="tel" id="phone" placeholder='Enter your phone number' />
                      </div>
                  </div>

                  <div className="recruitmentAddress">
                      <label htmlFor="address">Address</label>
                      <br />
                      <textarea type="text" id="address"  placeholder='Enter your address' rows={4}></textarea>
                  </div>

                  <Link to='/submit' className='link'>
                  <button className='submit'>Submit</button>
                  </Link>

                  </div>
    </div>
  )
}

export default Contact