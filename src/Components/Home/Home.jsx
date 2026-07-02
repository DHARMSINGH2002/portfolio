import React, { useEffect, useState } from "react";
import "./Home.css";
import man from "../../assets/man.png";
const words = ["WEB DEVELOPER", "SOFTWARE DEVELOPER", "EDITOR"];

function Home() {
  const [displayText, setDisplayText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const typingSpeed = isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length + 1));

        if (displayText.length === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        setDisplayText(currentWord.slice(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, wordIndex, isDeleting]);

  return (
    <div id='home'>
      <div className='lefthome'>
        <div className='homedetails'>
          <div className='line1'>I`m</div>
          <div className='line2'>Dharm Singh</div>
          <div className='line3'>
            <span>{displayText}</span>
            <span>_</span>
          </div>
          <button>Hire Me</button>
        </div>
      </div>
      <div className='righthome'>
        <img src={man} alt="" />
      </div>
    </div>
  );
}

export default Home;
