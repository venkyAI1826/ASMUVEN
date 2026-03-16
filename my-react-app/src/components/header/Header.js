import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from './logo.svg';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-info">
      <div className="container-fluid px-0 d-flex align-items-center">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <img src={logo} alt="logo" width="32" height="32" className="me-1" />
          ASMUVEN
        </Link>
        <Link className="btn btn-primary fw-bold ms-auto" to="/login">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Header;
