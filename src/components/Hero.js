import React, { useEffect, useState } from "react";

function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Software Engineer | Quality Assurance ";
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    if (textIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(typedText + fullText[textIndex]);
        setTextIndex(textIndex + 1);
      }, 50); // Faster typing speed
      return () => clearTimeout(timeout);
    }
  }, [textIndex, typedText]);

  return (
    <section id="home" className="hero-section">
      <div className="loading-bar"></div>
      <div className="hero-content">
        <h1>Hi, I'm <span style={{color: '#f472b6'}}> Ranumi Pesakya</span></h1>
        <p>A passionate <span className="typed-text">{typedText}</span><span className="cursor">|</span></p>
        <button 
          className="btn-primary"
          onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
        >
          View My Work
        </button>
      </div>
    </section>
  );
}

export default Hero;