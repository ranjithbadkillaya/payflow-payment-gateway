
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="logo-icon">P</div>
        <h2>PayFlow</h2>
      </div>

      <div className="nav-links">
        <a href="/">Payment</a>
        <a href="/history">Transactions</a>
      </div>

      <div className="nav-profile">
        <span>Secure Payment</span>
      </div>
    </nav>
  )
}

export default Navbar
