import React from 'react'
import TypingEffect from 'react-typing-effect';
import "./Home.css"
import Charizard from "../../assets/charizard.png"
import { Button } from 'react-scroll';
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'




function Home() {
  useGSAP(()=>{
    let tl1=gsap.timeline();
    tl1.from(".line1",{
      y:80,
      duration:0.6,
      opacity:0
    })
     tl1.from(".line2",{
      y:80,
      duration:0.6,
      opacity:0
    })
     tl1.from(".line3",{
      y:80,
      duration:0.6,
      opacity:0
    })
    gsap.from(".righthome img",{
       x:200,
      duration:0.6,
      opacity:0
    })
  })
  
  return (
    <div id="home">
      <div className="lefthome">
      <div className="homedetails">
        <div className="line1">
          I'M
        </div>
        <div className="line2">
          ADITYA DHE₹E
        </div>
        <div className="line3">
        SOFTWARE DEVELOPER
        
      </div>
      <button>HIRE ME</button>
      </div>
      </div>

      <div className="righthome">
        <img src={Charizard} alt="Charizard" />
      </div>
    </div>
  )
}


export default Home;
