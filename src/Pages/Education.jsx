import React from 'react'

function Education() {
  return (
    <section className="page-shell">
      <h1 className="page-title">Education</h1>

      <div className="education-stack">
        <article className="education-card education-card--blue">
          <img src="https://images.openai.com/static-rsc-4/yRyp_xQEqkBfiIJFJQuzFXN12Iv6aU9dhl7jsduwfzy_RpImh0PDPSQm2mY_TSEdbsIoAvfhitnkccqEx25wQQnGCttLv6Q2JY0yxWnnbAgyONEZ4L4Q1nQIqleXSCtI0B9vj5WYQ1V4rK1LjrEIObm6GQgV20UEfE3imdaNUJw?purpose=inline" alt="SRMCEM Logo" className="education-image" />
          <div>
            <h2>Bachelor of Technology (B.Tech)</h2>
            <h3>Shri Ramswaroop Memorial College of Engineering & Management, Lucknow</h3>
            <p><strong>Degree:</strong> Bachelor of Technology</p>
            <p><strong>Status:</strong> Currently Pursuing</p>
            <p><strong>Location:</strong> Lucknow, Uttar Pradesh</p>
            <p>
              Currently pursuing my B.Tech with a focus on programming, software development, web technologies, data structures, algorithms, and problem-solving while working on practical software projects.
            </p>
          </div>
        </article>

        <article className="education-card education-card--orange">
          <img src="https://images.openai.com/static-rsc-4/Rf-9ghlq-CV58NXhoUXH-pLucpPHgMmKka4MgB0h_1TOEwTqE2nYrWoq2OVl57xzJuuaM3IsZm4hSD_UpdehF9-Dg9e3vBbkv0rjdXjkOBFzggFkG9gAPSu6t3I9J03BQXC9BJTKN5KBFCBccY-5g1Lb_7eFjzH2wWVrtESMP-U?purpose=inline" alt="JNV Logo" className="education-image" />
          <div>
            <h2>Senior Secondary Education (Class XII)</h2>
            <h3>Jawahar Navodaya Vidyalaya, Gurugram</h3>
            <p><strong>Board:</strong> CBSE</p>
            <p><strong>Percentage:</strong> 90%</p>
            <p>
              Successfully completed higher secondary education with an excellent academic record, strengthening my foundation in Mathematics, Physics, and Computer Science.
            </p>
          </div>
        </article>

        <article className="education-card education-card--green">
          <img src="https://images.openai.com/static-rsc-4/Rf-9ghlq-CV58NXhoUXH-pLucpPHgMmKka4MgB0h_1TOEwTqE2nYrWoq2OVl57xzJuuaM3IsZm4hSD_UpdehF9-Dg9e3vBbkv0rjdXjkOBFzggFkG9gAPSu6t3I9J03BQXC9BJTKN5KBFCBccY-5g1Lb_7eFjzH2wWVrtESMP-U?purpose=inline" alt="JNV Logo" className="education-image" />
          <div>
            <h2>Secondary Education (Class X)</h2>
            <h3>Jawahar Navodaya Vidyalaya, Gurugram</h3>
            <p><strong>Board:</strong> CBSE</p>
            <p><strong>Percentage:</strong> 87%</p>
            <p>
              Completed secondary education with strong academic performance, developing analytical thinking and a keen interest in technology, programming, and logical problem-solving.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Education