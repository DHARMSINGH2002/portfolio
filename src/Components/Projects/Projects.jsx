import React from 'react'
import "./Project.css"
import Card from "../Card/Card.jsx"
import va from "../../assets/va.png"

function Projects() {
  return (
    <div id="projects">
       <h1>2+ YEARS EXPERIENCE IN PROJECTS </h1>
       <div className="slider">
         <Card  title="virtual assiatant" image={va}/>
        
         <Card  title="AI Framework" image={va}/>
         <Card  title="AI Assistant" image={va}/>
         <Card  title="AI Text remover" image={va}/>
         <Card  title="virtual assiatant" image={va}/>
        

       </div>

    </div>
  )
}

export default Projects
