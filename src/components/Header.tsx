import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const headerStyle: React.CSSProperties = {
  background: 'linear-gradient(90deg, #4756d8, #6f8dfc)',
  padding: '12px 20px',
  color: '#fff',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '20px',
  alignItems: 'center'
};

const linkStyle: React.CSSProperties = {
  color: '#fff',
  textDecoration: 'none',
  fontWeight: 500
};

const buttonStyle: React.CSSProperties = {
  background: '#fff',
  color: '#4756d8',
  border: 'none',
  padding: '6px 12px',
  borderRadius: 6,
  cursor: 'pointer',
  fontWeight: 600
};

const Header: React.FC = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = '/';
  };

  return (
    <header style={headerStyle}>
      <h2>BookBuddy</h2>

      <nav style={navStyle}>
        {user && (
          <Link to="/home" style={linkStyle}>
            Home
          </Link>
        )}

        {user && (
          <Link to="/wishlist" style={linkStyle}>
            Wishlist
          </Link>
        )}

        {/* ADMIN ONLY */}
        {user?.role === 'admin' && (
          <Link to="/admin" style={linkStyle}>
            Admin
          </Link>
        )}

        {user ? (
          <button style={buttonStyle} onClick={handleLogout}>
            Logout
          </button>
        ) : null}
      </nav>
    </header>
  );
};

export default Header;