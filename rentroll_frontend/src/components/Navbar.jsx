import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="navbar-brand">RentRoll</Link>
      
      <div className="navbar-links">
        <Link to="/properties">Properties</Link>
        <Link to="/tenants">Tenants</Link>
        <Link to="/payments">Ledger</Link>
        
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  )
}

export default Navbar