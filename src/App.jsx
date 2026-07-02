
import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import About from "./Components/About/About.jsx"
import Home from "./Components/Home/Home.jsx"
import Nav from "./Components/Navbar/Nav.jsx"
import Projects from "./Components/Projects/Projects.jsx"
import Contact from "./Components/Contacts/Contact.jsx"

gsap.registerPlugin(ScrollTrigger)

function App() {
  const appRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(["#home", "#about", "#projects", "#contact"])

      sections.forEach((section) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "+=120",
            toggleActions: "play none none reverse",
          },
        })

        tl.from(section, {
          opacity: 0,
          y: 50,
          duration: 0.9,
          ease: "power3.out",
        })

        const childTargets = section.querySelectorAll(
          "h1, h2, h3, .line1, .line2, .line3, img, .personalinfo, .slider, form, input, textarea, .card"
        )

        tl.from(childTargets, {
          opacity: 0,
          y: 24,
          stagger: 0.1,
          duration: 0.7,
          ease: "power3.out",
        }, "<0.2")
      })
    }, appRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={appRef}>
      <Nav />
      <Home />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
