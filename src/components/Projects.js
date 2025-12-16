import React from "react";

function Projects() {
  // You can add your real projects here later
  const projectList = [
    {
       id: 1,
      title: "Sri Lanka Travel Guide Website (GROUP)",
      description: "Developed a comprehensive travel website for tourists and locals to explore Sri Lanka district-wise, with key categories: Travel routes, hotels, hospitals, finance, and local foods etc. User-friendly interface with responsive design",
      tech: "HTML, CSS, MYSQL"
        
      
    },
    
     {
      id: 2,
      title: "Online Delivery System (Frontend)",
      description: " Developed the frontend of an Online Delivery System, focusing on creating a clean, user-friendly interface for browsing services and placing orders. The project includes structured UI components, responsive layouts, and basic client-side interactions to simulate a real-world delivery platform.The source code is maintained on GitHub",
      tech: "React, Vite"
      
    },

    {
      id: 3,
      title: "Skill Exchange & Job Seeker Mobile App (GROUP)",
      description: " A Flutter-based mobile application for skill-sharing and job matching with gamification features to enhance user engagement and facilitate professional connections.",
      tech: "Dart, Firebase, Flutter"
      
    },

     {
      id:4,
      title: "IoT-Based Real-Time Noise Pollution Monitoring(GROUP)",
      description: "An IoT-based project that detects and notifies users about noise pollution levels using sensors and microcontrollers",
      tech: "Arduino IDE, Sound Sensor,ESP32,Active Buzzer"
      
    },
    

    {
      id: 5,
      title: "Bank Management System",
      description: "Developed a Bank Management System using Java, designed to manage core banking operations efficiently. The system supports functionalities such as account creation, customer information management, deposit and withdrawal transactions, balance inquiries",
      tech: "Java, OOP, File Handling"
    },
    
    


  ];

  return (
    <section id="projects" className="section-container">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projectList.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech-tag">{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;