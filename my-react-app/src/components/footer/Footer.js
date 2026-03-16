import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="bg-light text-center py-3">
      <div className="container">
        <span className="text-muted">© {new Date().getFullYear()} ASMUVEN. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
