import React from 'react'

function Projects() {
  return (
    <section className="page-shell">
      <h1 className="page-title">My Projects</h1>

      <div className="page-grid-2">
        
        <article className="page-card page-card--orange">
          <h2>Jagdamba Homestay Website</h2>
          <p>A single-page responsive website developed for a homestay in Ayodhya with booking and feedback features.</p>
          <h3>Features</h3>
          <ul>
            <li>8 room listings with images</li>
            <li>Online booking system</li>
            <li>Customer feedback section</li>
            <li>Location map integration</li>
          </ul>
          <p><strong>Technologies:</strong> HTML, CSS, JavaScript</p>
        </article>

        <article className="page-card page-card--amber">
          <h2>Pharmacy Learning Notes (BPharma)</h2>
          <p>A structured digital collection of pharmacy subjects and notes for easy revision and exam preparation.</p>
          <h3>Features</h3>
          <ul>
            <li>Subject-wise notes organization</li>
            <li>Short answers for exams</li>
            <li>Important questions collection</li>
            <li>Easy-to-understand explanations</li>
          </ul>
          <p><strong>Technologies:</strong> Markdown, PDF, Digital Tools</p>
        </article>

        <article className="page-card page-card--green">
          <h2>AWS Cloud Learning Project</h2>
          <p>A beginner-level cloud project where I am learning deployment of websites using AWS services.</p>
          <h3>Features</h3>
          <ul>
            <li>EC2 instance setup</li>
            <li>Static website hosting</li>
            <li>Basic database understanding</li>
            <li>Cloud architecture basics</li>
          </ul>
          <p><strong>Technologies:</strong> AWS (EC2, S3), Linux</p>
        </article>

        <article className="page-card page-card--blue">
          <h2>Future Project: Smart Pharmacy System</h2>
          <p>A planned project combining pharmacy knowledge with technology to create a smart medicine management system.</p>
          <h3>Planned Features</h3>
          <ul>
            <li>Medicine recommendation system</li>
            <li>Prescription tracking</li>
            <li>Cloud-based storage</li>
            <li>User authentication</li>
          </ul>
          <p><strong>Technologies:</strong> React, Node.js, MongoDB, AI</p>
        </article>

      </div>
    </section>
  )
}

export default Projects