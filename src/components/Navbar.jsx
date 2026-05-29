import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const close = () => setOpen(false)

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="ag-navbar navbar navbar-expand-md px-3 sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/" onClick={close}>
          Aysel Glow
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className={isActive('/')} to="/" onClick={close}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className={isActive('/test')} to="/test" onClick={close}>Skin Test</Link>
            </li>
            <li className="nav-item">
              <Link className={isActive('/routine')} to="/routine" onClick={close}>Routine</Link>
            </li>
            <li className="nav-item">
              <Link className={isActive('/tips')} to="/tips" onClick={close}>Tips</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
