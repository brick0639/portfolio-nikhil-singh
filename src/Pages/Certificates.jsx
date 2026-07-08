import React from 'react'

function Certificates() {
  return (
    <section className="page-shell">
      <h1 className="page-title">My Certificates</h1>

      <div className="page-grid-2">

        <article className="cert-card cert-card--orange">
          <div className="cert-icon"><h1>🌐</h1></div>
          <h2>Web Development</h2>
          <p>Completed training in HTML, CSS, JavaScript, and responsive web design.</p>
        </article>

        <article className="cert-card cert-card--blue">
          <div className="cert-icon"><h1>⚛️</h1></div>
          <h2>React Development</h2>
          <p>Learned React fundamentals including components, hooks, routing, and UI design.</p>
        </article>

        <article className="cert-card cert-card--green">
          <div className="cert-icon"><h1>☁️</h1></div>
          <h2>AWS Cloud Fundamentals</h2>
          <p>Gained knowledge of EC2, S3, and basic cloud deployment concepts.</p>
        </article>

        <article className="cert-card cert-card--amber">
          <div className="cert-icon"><h1>💊</h1></div>
          <h2>Pharmacy Studies (BPharma)</h2>
          <p>Academic coursework and knowledge in pharmaceutical sciences and drug studies.</p>
        </article>

      </div>
    </section>
  )
}

export default Certificates