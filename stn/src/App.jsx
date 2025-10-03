import React from 'react'
import { BrowserRouter,
  Routes,
  Route
    } from 'react-router-dom';

import Header from './Header'
import Home from './Home'
import About from './About'
import Client from './Client'
import Recruitment from './Recruitment'
import Policies from './Policies'
import Contact from './Contact'
import Jobs from './Jobs'

import Business from './Business'
import Account from './Account'
import './App.css'
import Manager from './Manager'
import Develop from './Develop'
import Developlink from './Developlink'
import Businesslink from './Businesslink'
import Managerlink from './Managerlink';
import Footer from './Footer';
import Submit from './Submit';



    function App() {
      return (
        
        
        
        <BrowserRouter>
        <Header />
        
          <div className="app">
            <Routes>
              <Route path='/submit' element={<Submit />}></Route>
              <Route path='/managerLink' element={<Managerlink />}></Route>
              <Route path='/businessLink' element={<Businesslink />}></Route>
              <Route path='/developLink' element={<Developlink />}></Route>
              <Route path='/develop' element={<Develop />}></Route>
              <Route path='/manager' element={<Manager />}></Route>
              <Route path='/account' element={<Account />}></Route>
              <Route path='/business' element={<Business />}></Route>
              <Route path='/jobs' element={<Jobs />}></Route>
              <Route path='/contact' element={<Contact />}></Route>
              <Route path='/policies' element={<Policies />}></Route>
              <Route path='/about' element={<About />}></Route>
              <Route path='/home' element={<Home />}></Route>
              <Route path='/client' element={<Client />}></Route>
              <Route path='/recruitment' element={<Recruitment />}></Route>
              </Routes>
         </div>
         <Footer />
         </BrowserRouter>
         
         
      )
    }
    
    export default App