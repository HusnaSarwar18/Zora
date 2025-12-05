import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-content">
        <Link to="/home" className="nav-logo">
          <span className="nav-logo-text">vedron</span>
        </Link>

        <div className="nav-links">
          <Link to="/zora" className="nav-link">Products</Link>
          <Link to="/research" className="nav-link">Research</Link>
          <Link to="/for-businesses" className="nav-link">For businesses</Link>
          <Link to="/start-working" className="nav-link">Start working</Link>
          <Link to="/search-roles" className="nav-link">Search roles</Link>
          <Link to="/book-demo" className="nav-cta">
            Book a Demo →
          </Link>
          <Link to="/login" className="nav-login">Log In</Link>
        </div>

        <button className="nav-menu-toggle" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
