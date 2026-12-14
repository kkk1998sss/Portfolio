import React from 'react'
import './nav.css'
import {AiOutlineHome} from 'react-icons/ai'
// import {AiOutlineUser} from 'react-icons/ai'
import user from '../../assets/680-it-developer-outline.gif'

import {BiBook} from 'react-icons/bi'
import {RiServiceLine} from 'react-icons/ri'
import {AiOutlineMessage} from 'react-icons/ai'
import { useState } from 'react'


const Nav = () => {
  const [activeNev, setActiveNav] = useState('#')
  return (
    <nav>
      <button type="button" onClick={()=>{setActiveNav('#'); window.scrollTo({top: 0, behavior: 'smooth'})}} className={activeNev === '#' ? 'active': ''} aria-label="Home" title="Home"><AiOutlineHome/></button>
      <a href="#about" onClick={()=>setActiveNav('#about')} className={activeNev === '#about' ? 'active': ''} aria-label="About" title="About"><img src={user} alt=""/></a>
      <a href="#experience" onClick={()=>setActiveNav('#experience')} className={activeNev === '#experience' ? 'active':''} aria-label="Experience" title="Experience"><BiBook/></a>
      <a href="#services" onClick={()=>setActiveNav('#services')} className={activeNev === '#services' ? 'active':''} aria-label="Services" title="Services"><RiServiceLine/></a>
      <a href="#jobfit" onClick={()=>setActiveNav('#jobfit')} className={activeNev === '#jobfit' ? 'active':''} aria-label="JobFit demo"><span className="nav__jobfit">JF</span></a>
      <a href="#contact" onClick={()=>setActiveNav('#contact')} className={activeNev === '#contact' ? 'active':''}><AiOutlineMessage/></a>
    </nav>
  )
}

export default Nav