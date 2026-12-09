import React from 'react'
import "./Projects.css"
import Card from '../Card/Card'
import netflix from "../../assets/netflix.png"
import ruby from "../../assets/ruby.png"
import {useGSAP} from "@gsap/react"
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function Projects() {
  useGSAP(()=>{
    gsap.from("#head",{
      y:100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:"#head",
       scroll:"body",
       scrub:2,
       start:"top 80%",
       end:"top 20%"
      }
    })
     gsap.from(".slider",{
      x:-100,
      duration:0.6,
      opacity:0,
      stagger:1,
      scrollTrigger:{
       trigger:".slider",
       scroll:"body",
       scrub:2,
       start:"top 80%",
       end:"top 20%"
      }
    })
    })

  return (
    <div id="projects">
      <h1 id='head'>1+ YEARS OF EXPERIENCE IN PROJECT</h1>
      <div className="slider">
        <Card title="NETFLIX CLONE" image={netflix}/>
        <Card title="VIRTUAL ASSISTANT RUBY" image={ruby}/>
        <Card/>
        <Card/>
        <Card/>
     
      </div>
    </div>
  )
}

export default Projects
