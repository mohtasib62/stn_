import React from 'react'
import './Recruitment.css'
import { Link } from 'react-router-dom'

function Recruitment() {
  return (
    <div className='recruitment'>
         
             <h1>Recruitment</h1>

             <p className="recruitmentOne">If you are interested in pursuing a career within our dynamic and rapidly evolving security company, we invite you to provide your</p>
              <p className="recruitmentTwo">details below. We are always on the lookout for talented individuals who are passionate about security and technology.</p>

              <div className="recruitmentForm">
                  <p>Contact details</p>

                  <hr />

                  

                  <div className="recruitmentName">
                      <div className="recruitmentNameLabel">
                               <label htmlFor="name">First Name</label>
                               <br />
                      <input type="text" id="name" placeholder='Enter your name' />
                      </div>

                      <div className="recruitmentNameLabel">
                         <label htmlFor="name">Last Name</label>
                         <br />
                      <input type="text" id="name" placeholder='Enter your name' />
                      </div>

                  </div>

                  <hr />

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
                  <hr />

                  <div className="recruitmentAddress">
                      <label htmlFor="address">Address</label>
                      <br />
                      <textarea type="text" id="address"  placeholder='Enter your address' rows={4}></textarea>
                  </div>
                  <hr />

                  <div className="recruitmentDetail">
                    <div className="recruitmentNameLabel">
                      <label htmlFor="details">Postcode</label>
                      <br />
                      <input id="details" placeholder='Enter your postcode'></input>
                    </div>
                    <div className="recruitmentNameLabel">
                      <label htmlFor="details">SIA License Number</label>
                      <br />
                      <input id="details" placeholder='Enter your license number'></input>
                  </div>
                  </div>
                  <hr />

                  <div className="recruitmentTickBox">
                       <label htmlFor="checkbox" id="checkbox" >Pls select what applies you</label>
                       <br />

                       <input type="checkbox" id="tick"/>
                        <label htmlFor="tick">Eligible to work in uk</label>
                        <input type="checkbox"  id="tick" />
                        <label htmlFor="tick">Full driving license</label>
                        <input type="checkbox"  id="tick" />
                        <label htmlFor="tick">Own transport</label>

                  </div>

                  <hr/>

                  <div className="recruitmentTickBox">
                       <label htmlFor="checkbox" id="checkbox">Pls select the Jobs you are interested In</label>
                       <br />

                       <input type="checkbox" id="tick"/>
                        <label htmlFor="tick">Mobile response</label>
                        <input type="checkbox"  id="tick" />
                        <label htmlFor="tick">Static guarding</label>
                        <input type="checkbox"  id="tick" />
                        <label htmlFor="tick">Retail security</label>
                        <input type="checkbox"  id="tick" />
                        <label htmlFor="tick">Dog handling</label>
                        
                  </div>
                  <hr />

                  <Link to='/submit' className='link'>
                  <button className='submit'>Submit</button>
                  </Link>
              </div>
    </div>
  )
}

export default Recruitment