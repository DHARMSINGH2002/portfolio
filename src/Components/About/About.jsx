import React from 'react'
import "./About.css"
import Card from '../Card/Card.jsx'
import mern from "../../assets/mern.png"
import java from "../../assets/java.png"
import dsa from "../../assets/dsa.png"

function About() {
  return (
    <div id='about'>
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Information</h1>
            <ul className='info'>
              <li><strong>Name:</strong> DHARM SINGH</li>
              <li><strong>Email:</strong> DHarm.doe@example.com</li>
              <li><strong>Location:</strong> Rajasthan ,India</li>
            </ul>
          </div>
          <div className="personalinfo">
            <h1>Education</h1>
            <ul className='info'>
              <li><strong>Degree:</strong> Bachelor of Science in Computer Science</li>
              <li><strong>University:</strong> Rajasthan University</li>
              <li><strong>Graduation Year:</strong> 2020</li>
            </ul>
          </div>
          <div className="personalinfo">
            <h1>Experience</h1>
            <ul className='info'>
              <li><strong>Position:</strong> Software Engineer</li>
              <li><strong>Company:</strong> Tech Solutions Inc.</li>
              <li><strong>Duration:</strong> 2020 - Present</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="MERN Stack Developer" image={mern}/>
        <Card title="Frontend Developer" image={java}/>
        <Card title="Backend Developer" image={dsa}/>
        
      </div>
    </div>
  )
}

export default About
