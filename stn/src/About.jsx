import React from 'react'
import './About.css'
import img from './image/about-us.jpg'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className='about'>
        
         <span className='about-one'>About STN Security</span>

         <span className="about-two">Our dedicated STN Security team are here to provide you with a
           first class security services that you can depend on.</span>

           <div className="about-banner">

             <img src={img} alt="Pic" className='slide-right'/>

             <div className="about-banner-side-text-slide-left">

             <span className="about-banner-one">Our Mission</span>

   <span className="about-banner-two">Our officers use their vast training to focus on offering the highest quality security and safety solutions for each work. STN Security is delighted to outperform its competitors with superior security solutions.</span>

   <span className="about-banner-three">We can handle individual security needs better than anyone else at the most competitive pricing. That’s what most of our stakeholders and residents want, and it’s what we specialise in providing.</span>

   <span className="about-banner-four">We take the time to learn about the security solutions that stakeholders and residents require so that we can provide the most precise security solutions to everyone.</span>

             </div>

           </div>

           <div className="about-footer">
             
             <span className="bespoke">Bespoke Security packages</span>

             <span className="altough">Although STN is essentially London based we provide security services throughout mainland UK. Our company comprises of professionals with years of extensive security industry experience.</span>

             <span className="about-footer-heading">Customised Services</span>

             <span className="about-footer-text">We are in the business of helping our clients protect the ones they love and the things they have worked hard for. We specialize in providing maximum security by designing a customized security system according to the preferences of the client.</span>

             <span className="about-footer-heading">Quality Servicez</span>

             <span className="about-footer-text">We have reached towards offering outstanding levels of services through innovation, transparency and teamwork. We are proud to say that our services are considered to be the best.</span>

             <span className='about-footer-heading'>Right on Time</span>

             <span className="about-footer-text">Place all your security worries behind you and take a sigh of relief because STN Security solutions can let you feel secure. Our professional will be right on time whenever and wherever you will need it, even during emergencies.</span>
           </div>

           <div className='touch'>
      <h3 className='quote'>Needing A Quote</h3>
      <p className="quote-text">Contact our security experts now to discuss your security requirements and get a quote from us</p>
      
    <Link to='/contact' className='link'>
      <button className='so'>Contact Us</button>
      </Link>
    
    </div>

    </div>
  )
}
