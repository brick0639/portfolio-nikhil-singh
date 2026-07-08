import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <nav className="navbar">
      <Link className="nav-link" to="/">Details</Link>
      <Link className="nav-link" to="/projects">Projects</Link>
      <Link className="nav-link" to="/education">Education</Link>
      <Link className="nav-link" to="/certificates">Certificates</Link>
    </nav>
  )
}

export default Header