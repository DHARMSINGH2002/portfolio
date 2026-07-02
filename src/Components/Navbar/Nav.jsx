import React, { useRef } from 'react'
import "./Nav.css"
import {Link} from "react-scroll"
import {useGSAP} from "@gsap/react"
import {gsap} from "gsap"
function Nav() {
   const menu = useRef(null)
   const mobile = useRef(null)
   useGSAP(() => {
      let t1 = gsap.timeline()
      t1.from("nav h1", {
         opacity: 0,
         y: -100,
         duration: 1,
         ease: "power2.out"
      }  )
      t1.from("nav ul li", {
         opacity: 0,
         y: -100, duration: 1,
         stagger: 1,
         ease: "power2.out"
      })
      
   }, [])
  return (
   
    <nav>
        <h1>PORTFOLIO</h1>

        <ul className='desktopmenu'>
           <Link to='home'  smooth={true} activeClass='active'spy={true} duration ={500}><li>HOME</li></Link> 
           <Link to='about'  smooth={true} activeClass='active' spy={true} duration ={500}><li>ABOUT</li></Link> 
           <Link to='projects'  smooth={true } activeClass='active' spy={true}  duration ={500}><li>PROJECTS</li></Link> 
           <Link to='contact '  smooth={true} activeClass='active' spy={true} duration ={500}><li>CONTACTS</li></Link> 
            
        </ul>
          <div className='hamburger' ref={menu} onClick={() => {
             if (mobile && mobile.current) {
                mobile.current.classList.toggle("activemobile")
                
             }
             menu.current.classList.toggle("activeham")
          }}>
            <div className='ham'></div>
            <div className='ham'></div>
            <div className='ham'></div>
         </div>
        <ul className='mobilemenu' ref={mobile} >
           <Link to='home'  smooth={true} activeClass='active'spy={true} duration ={500}><li>HOME</li></Link> 
           <Link to='about'  smooth={true} activeClass='active' spy={true} duration ={500}><li>ABOUT</li></Link> 
           <Link to='projects'  smooth={true } activeClass='active' spy={true}  duration ={500}><li>PROJECTS</li></Link> 
           <Link to='contact '  smooth={true} activeClass='active' spy={true} duration ={500}><li>CONTACTS</li></Link> 
            
        </ul>
    </nav>
  )
}

export default Nav
