import { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <nav className="navbar navbar-expand-md bg-white border-bottom sticky-top shadow-sm">
      <div className="container">

        <span className="navbar-brand fw-bold" style={{ color: '#ff9900', fontSize: '1.3rem' }}>
          <i className="fa-solid fa-car me-2"></i>
          Hot Wheels Hub
        </span>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuAbierto ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { color: '#ff9900', fontWeight: 600 } : { color: '#555' }
                }
              >
                <i className="fa-solid fa-house me-1"></i>
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/coleccion"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { color: '#ff9900', fontWeight: 600 } : { color: '#555' }
                }
              >
                <i className="fa-solid fa-car-side me-1"></i>
                Mi Colección
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/categorias"
                className="nav-link"
                style={({ isActive }) =>
                  isActive ? { color: '#ff9900', fontWeight: 600 } : { color: '#555' }
                }
              >
                <i className="fa-solid fa-tags me-1"></i>
                Categorías
              </NavLink>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
