import React, { useRef } from 'react'
import "./Nav.css"
import { Link } from 'react-scroll'
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'

function Nav() {
  let menu=useRef()
  let mobile=useRef()
  useGSAP(
    ()=>{
      let tl = gsap.timeline()
      tl.from("nav h1",{
        y:-100,
        duration:0.2,
        opacity:0
      })
      tl.from("nav ul li",{
          y:-100,
        duration:0.2,
        opacity:0,
        stagger:1
      })
    })
 
  return (
 <nav>
  <h1>PORTFOLIO</h1>
  <ul className='desktopmenu'>
    <Link to="home" activeclass='active' spy={true} duration={500}><li>Home </li></Link>
    <Link to="about" activeclass='active'spy={true} smooth={true} duration={500}><li>About</li></Link>
    <Link to="projects" activeclass='active' spy={true} smooth={true} duration={500}><li>Project</li></Link>
    <Link to="contact" activeclass='active' spy={true} smooth={true} duration={500}><li>Contacts</li> </Link>
  </ul>

  <div className="hamberger"ref={menu} onClick={()=>{
    mobile.current.classList.toggle("activemobile")
     menu.current.classList.toggle("activeham")
  }

  }>
    <div className="ham"></div>
    <div className="ham"></div>

    <div className="ham"></div>
  </div>
   <ul className='mobilemenu' ref={mobile}>
    <Link to="home" activeclass='active' spy={true} duration={500}><li>Home </li></Link>
    <Link to="about" activeclass='active'spy={true} smooth={true} duration={500}><li>About</li></Link>
    <Link to="projects" activeclass='active' spy={true} smooth={true} duration={500}><li>Project</li></Link>
    <Link to="contact" activeclass='active' spy={true} smooth={true} duration={500}><li>Contacts</li> </Link>
  </ul>
 </nav>
  )
}

export default Nav
