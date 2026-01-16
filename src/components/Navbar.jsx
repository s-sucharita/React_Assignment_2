import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const getActive = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');
  const { user, logout } = useContext(AuthContext);
  const cart = useSelector(s => s.cart);
  const cartCount = cart.items.reduce((s, i) => s + i.quantity, 0);

  return (
    <header className="nav-header">
      <nav className="nav">
        <div className="brand">ReactRoute Explorer</div>
        <div className="nav-links">
          <NavLink to="/" className={getActive} end>
            Home
          </NavLink>
          <NavLink to="/about" className={getActive}>
            About
          </NavLink>
          <NavLink to="/users" className={getActive}>
            Users
          </NavLink>
          {user && user.role === 'Admin' && (
            <NavLink to="/admin-panel" className={getActive}>Admin</NavLink>
          )}
          {user && user.role === 'User' && (
            <NavLink to="/user-panel" className={getActive}>Products</NavLink>
          )}
          <NavLink to="/cart" className={getActive}>Cart{cartCount > 0 ? ` (${cartCount})` : ''}</NavLink>

          {!user ? (
            <>
              <NavLink to="/login" className={getActive}>Login</NavLink>
              <NavLink to="/register" className={getActive}>Register</NavLink>
            </>
          ) : (
            <button className="btn btn-secondary" onClick={logout}>Logout</button>
          )}
        </div>
      </nav>
    </header>
  );
}