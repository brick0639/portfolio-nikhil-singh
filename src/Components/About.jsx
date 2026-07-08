import React from 'react'
import myImage from '../assets/myimage.jpeg'

function About() {
  return (
    <section className="about-card">
      <div className="profile-panel">
        <img className="profile-image" src={myImage} alt="Profile" />
        <h1 className="profile-name">Nikhil Kumar Singh</h1>
        <h3 className="profile-id">(2401220100164)</h3>
        <h3 className="profile-role">Software Engineer</h3>
        <p className="profile-tag">Welcome to my portfolio!</p>
      </div>

      <div className="about-content">
        <h2>About Me</h2>
        <p>
          I am a passionate Software Engineer with a strong interest in web
          development, software design, and problem-solving. I enjoy creating
          responsive, user-friendly applications that combine functionality with
          clean and modern designs.
        </p>
        <p>
          My technical skills include HTML, CSS, JavaScript, React, Java, Python,
          and database management. I continuously explore new technologies and
          frameworks to improve my development skills and stay up to date with
          industry trends.
        </p>
        <p>
          I am enthusiastic about learning, collaborating with teams, and solving
          real-world challenges through technology. My goal is to build efficient,
          scalable, and impactful software solutions while growing as a developer.
        </p>
      </div>
    </section>
  )
}

export default About