import React from 'react'
import con from "../../assets/contact.png"
import "./Contact.css"

function Contact() {
  return (
    <div id="contact">
      <div className="leftcontact">
        <img src={con} alt="Contact" />
      </div>
      <div className="rightcontact">
        <form action="https://formspree.io/f/xnjkgnbp" method="POST">
          <input name="Username" type="text" placeholder="Name" />
          <input name="Email" type="email" placeholder="Email" />
          <textarea name="Message" id="textarea" cols="30" rows="10" placeholder="Message"></textarea>
          <input type="submit" id="btn" value="Submit" />
        </form>
      </div>
    </div>
  )
}

export default Contact
