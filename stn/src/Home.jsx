import React from 'react'
import './Home.css'
import img from './image/banner.jpg'
import img1 from './image/about-us.jpg'
import img2 from './image/support.jpg'
import img3 from './image/event.jpg'
import img4 from './image/manned.jpg'
import img5 from './image/Screenshot 2025-01-26 153955.png'
import { Link } from 'react-router-dom'


export default function Home() {
  return (
    <div className='home'>
        
       <img src={img} alt="Home-Image" className='banner kenburns-top'/>

         <div className="homeOneBox">
         <span className='homeOne'>Your security our expertise, safeguarding people,
         property and assets.</span>
         </div>

         <div className="homeTwoBox">
         <span className="homeTwo">At STN Security we are a highly responsive
         short or long-term contractual Security Guard Service. Our Security
          guard teams are SIA licensed and are trained to deliver a full range
           of security services.</span>
         </div>

           

             <div className="homeSelectionPic">

               <div className="picOne">
               <img src={img1} alt="Pic" className="door" />
               <span className='doorText'>Door supervisor</span>
               </div>

                <div className="picTwo">
                <img src={img2} alt="Pic" className="event" />
                <span className='eventText'>Event security</span>
                </div>

                <div className="picThree">
                <img src={img3} alt="Pic" className="support" />
                <span className="supportText">Support security</span>
                </div>

                <div className="picFour">
                <img src={img4} alt="Pic" className="manned" />
                <span className="mannedText">Manned security</span>
                </div>

             </div>  

             <div className="zero">o</div>

             <img src={img5} alt="Pic" className="elogos" />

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
