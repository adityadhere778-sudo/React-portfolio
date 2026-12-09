import React from 'react'
import "./Contact.css"

import contact from "../../assets/contact.png"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)



function Contact() {
   useGSAP(()=>{
    gsap.from(".leftcontact",{
      x:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".leftcontact",
       scroll:"body",
       scrub:2,
       start:"top 50%",
       end:"top 20%"
      }
    })
       gsap.from(".rightcontact",{
      y:100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".rightcontact",
       scroll:"body",
       scrub:2,
       start:"top 50%",
       end:"top 20%"
      }
    })
  })
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={contact} alt="" />

      </div>
      <div className="rightcontact">
    <form action="https://formspree.io/f/xyejypkk" method='POST'>
      <input name='Username
      ' type="text" placeholder='Name'/>
      <input name='Email' type="email" placeholder='Email' />
      <textarea name="message" id="textarea" placeholder='Message Me'></textarea>
        <input type="Submit" id='btn' value="Submit" />
    </form>
  
      </div>
    </div>
  )
}

export default Contact
