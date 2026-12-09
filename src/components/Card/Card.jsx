import React from 'react'
import "./Card.css"
import mern from "../../assets/mern.png"
import netflix from "../../assets/netflix.png"
import ruby from "../../assets/ruby.png"

function Card({title,image}) {
  return (
    <div className='card'>     
    <h1>{title}</h1>
    <div className="hovercard">
        <img src={image} alt="" />
    </div>
    </div>
  )
}

export default Card
