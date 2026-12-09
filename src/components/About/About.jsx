import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern.png"
import python from "../../assets/python.png"
import dsa from "../../assets/dsa.jpg"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)


function About() {
   useGSAP(()=>{
    gsap.from(".circle",{
      x:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".circle",
       scroll:"body",
       scrub:2,
   
       start:"top 50%",
       end:"top 20%"
      }
    })
       gsap.from(".line",{
      x:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".line",
       scroll:"body",
       scrub:2,
  
       start:"top 50%",
       end:"top 20%"
      }
    })
      gsap.from(".aboutdetails h1",{
      x:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".aboutdetails h1",
       scroll:"body",
       scrub:2,
  
       start:"top 50%",
       end:"top 20%"
      }
    })
  gsap.from(".aboutdetails li",{
      y:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".circle",
       scroll:"body",
       scrub:2,
    
       start:"top 50%",
       end:"top 20%"
      }
    })
     gsap.from(".rightabout .card",{
      x:100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".circle",
       scroll:"body",
       scrub:2,
    
       start:"top 50%",
       end:"top 20%"
      }
    })
   
  })
  return (
    <div id="about">
      <div className="leftabout">
    <div className="circle-line">
      <div className="circle">

      </div>
      <div className="line">

      </div>
      <div className="circle">

      </div>
      <div className="line">

      </div>
      <div className="circle">

      </div>
  
    </div>
    <div className="aboutdetails">
      <div className="personalinfo">
        <h1>PERSONAL INFORMATION</h1>
        <ul>
          <li>
            <span>Name:</span>: ADITYA DHERE
          </li>
          <li>
            <span>Age</span>:20
          </li>
          <li>
            <span>GENDER</span>: MALE
          </li>
          <li><span>LANGUAGE KNOWN</span>: ENGLISH, HINDI, MARATHI</li>
        </ul>
      </div>
      <div className="education">
        <h1>EDUCATION</h1>
        <ul>
          <li>
            <span>DEGREE</span>: BCA
          </li>
          <li>
            <span>BRANCH</span>: COMPUTER SCIENCE
          </li>
          <li>
            <span>UNIVERSITY</span>: RANI CHANAMMA UNIVERSITY
          </li>
           <li>
            <span>CGPA</span>:7.2
          </li>
        </ul>
      </div>
      <div className="skills">
        <h1>SKILLS</h1>
        <ul>
          <li>MERN STACK</li>
         
          <li>TAILWIND CSS</li>
          <li>DSA</li>
        </ul>
      </div>
      </div>
      </div>
      <div className="rightabout">
     <Card title="MERN WEB DEVELOPER" image={mern}/>
     <Card title="PYTHON" image={python}/>
     <Card title="DSA" image={dsa}/>
      </div>
    </div>

  )
}

export default About
