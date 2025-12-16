import React, { useEffect, useRef } from "react";

function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    "React & tailwind", "JavaScript", "Node.js", "MongoDB",
    "HTML & CSS", "Git & GitHub", "MYSQL", "UI/UX Design",
    "Quality Assurance", "Java", "Python", "Dart"
  ];

  return (
    <section id="about" className="section-container" ref={sectionRef}>
      <div className="about-header">
        <h2>About Me</h2>
        <div className="section-subtitle">
          Passionate QA-Focused Developer & Computer Science Student
        </div>
      </div>

      <div className="about-content">
        <div className="about-main">
          <div className="about-text">
            <div className="intro-highlight">
              <span className="highlight-text">Hello, I'm Ranumi Pesakya</span>
            </div>
            
            <p className="lead-text">
              A dedicated Computer Science undergraduate at NSBM Green University, 
              pursuing the BSc (Hons) Computer Science degree awarded by the University of Plymouth, UK.
            </p>
            
            <div className="about-details">
              <p>
                I specialize in bridging the gap between development and quality assurance, 
                with a strong focus on delivering reliable, high-quality software through 
                meticulous testing, attention to detail, and continuous improvement practices.
              </p>
              
              <div className="education-highlight">
                <div className="education-item">
                  <div className="education-icon">🎓</div>
                  <div>
                    <h4>BSc (Hons) Computer Science</h4>
                    <p className="education-details">
                      NSBM Green University • University of Plymouth, UK
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="skills-section">
            <div className="skills-header">
              <h3>Technical Skills</h3>
              <div className="skills-subtitle">
                Technologies & methodologies I work with
              </div>
            </div>
            
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div 
                  className="skill-card" 
                  key={skill}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="skill-icon">
                    {skill.includes("React & tailwind") }
                    {skill.includes("JS") && "📜"}
                    {skill.includes("Node") && "🚀"}
                    {skill.includes("Mongo") && "🍃"}
                    {skill.includes("HTML") && "🎨"}
                    {skill.includes("Git") && "📦"}
                    {skill.includes("MYSQL") && ""}
                    {skill.includes("UI/UX") && "✨"}
                    {skill.includes("Quality") && "✅"}
                    {skill.includes("Java") && ""}
                    {skill.includes("Python") && "🔄"}
                    {skill.includes("Dart") && "📈"}
                    {!["React & tailwind ", "JavaScript", "Node.js", "MongoDB", "HTML & CSS", "Git & GitHub", 
                      "REST APIs", "UI/UX Design", "Quality Assurance", "Software Testing", 
                      "Python", "Dart"].includes(skill) && "💻"}
                  </div>
                  <span className="skill-name">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="career-goal">
          <div className="goal-icon">🎯</div>
          <p className="goal-text">
            My objective is to grow as a professional software engineer specializing in quality assurance, 
            contributing to impactful projects while continuously expanding my technical expertise and 
            driving software excellence through innovative testing strategies.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Quality Focus</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">Continuous</div>
            <div className="stat-label">Learning Mindset</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">Detail</div>
            <div className="stat-label">Oriented</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;