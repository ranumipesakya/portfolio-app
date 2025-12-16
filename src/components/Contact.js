import React from "react";
import { FiMail, FiLinkedin, FiGithub, FiDownload } from "react-icons/fi";

function Contact() {
  const socialLinks = [
    { 
      icon: <FiMail />, 
      text: "pesakya@gmail.com", 
      link: "mailto:pesakya@gmail.com" 
    },
    { 
      icon: <FiLinkedin />, 
      text: "linkedin.com/in/myprofile", 
      link: "https://www.linkedin.com/in/ranumi-pesakya-7b763a254/" 
    },
    { 
      icon: <FiGithub />, 
      text: "github.com/myprofile", 
      link: "https://github.com/ranumipesakya" 
    },
    { 
      icon: <FiDownload />, 
      text: "Download CV", 
      link: "/Ranumi's CV.pdf", 
      download: true 
    }
  ];

  return (
    <section id="contact" className="section-container">
      <h2>Get In Touch</h2>
      <div className="social-links">
        {socialLinks.map((social, index) => (
          <a 
            key={index} 
            href={social.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <span className="social-icon">{social.icon}</span>
            <span>{social.text}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
