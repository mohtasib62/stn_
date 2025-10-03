import React from 'react'
import './Header.css'
import img1 from './image/stn-logo.png'
import { Link } from 'react-router-dom'


export default function Header() {
  return (
    <div className='header'>
        
        <Link to="/home" className='links'>
        <img src={img1} className='logo' />
        </Link>
        
      
      
        <div className="header-nav">
        <Link className="links" to="/about">
            <span className="headerOption">
                About us
            </span>
        </Link>
            
        
           <Link className='links' to="/client">
           <span className="headerOption">
                Client services
            </span>
           </Link>
            
           <Link className='links' to="/recruitment">
           <span className="headerOption">
                Recruitment
            </span>
           </Link>

             <Link className='links' to="/policies">
           <span className="headerOption">
                Policies
            </span>
           </Link>

            <Link className='links' to="/contact">
           <span className="headerOption">
                Contact us
            </span>
           </Link>

             <Link className='links' to="/jobs">
           <span className="headerOption">
                Jobs
            </span>
           </Link>
        </div>

    </div>
  )
}
